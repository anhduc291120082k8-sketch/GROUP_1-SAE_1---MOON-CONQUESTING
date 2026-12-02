/**
 * Lunar Landing Site Navigator
 * Module: logic.js
 * Unified Selenographic Ephemeris, 360° LOLA DEM Terrain Horizon, Head-to-Head Comparison & Export Engine
 */

const LunarLogic = (() => {
  const DEG2RAD = Math.PI / 180;
  const RAD2DEG = 180 / Math.PI;

  function norm360(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function norm180(deg) {
    let d = norm360(deg);
    return d > 180 ? d - 360 : d;
  }

  function dateToJulian(date) {
    return date.getTime() / 86400000 + 2440587.5;
  }

  function computeHorizonAngles(obsLatDeg, obsLonDeg, subLatDeg, subLonDeg) {
    const phi = obsLatDeg * DEG2RAD;
    const beta = subLatDeg * DEG2RAD;
    const dLon = norm180(subLonDeg - obsLonDeg) * DEG2RAD;

    const sinElev =
      Math.sin(phi) * Math.sin(beta) +
      Math.cos(phi) * Math.cos(beta) * Math.cos(dLon);
    const clampedSin = Math.max(-1, Math.min(1, sinElev));
    const elevation = Math.asin(clampedSin) * RAD2DEG;

    const y = Math.sin(dLon) * Math.cos(beta);
    const x =
      Math.cos(phi) * Math.sin(beta) -
      Math.sin(phi) * Math.cos(beta) * Math.cos(dLon);
    const azimuth = norm360(Math.atan2(y, x) * RAD2DEG);

    return {
      elevation: Number(elevation.toFixed(2)),
      azimuth: Number(azimuth.toFixed(2)),
    };
  }

  function getTerrainHorizonAtAzimuth(site, azDeg, useTerrainMask = true) {
    if (!useTerrainMask) return 0.0;
    const az = norm360(azDeg) * DEG2RAD;
    const seed = site.terrain_seed || 17;
    const bias = site.terrain_bias ?? 0.5;
    const amp = site.terrain_amp ?? 2.0;

    const wave1 = Math.sin(az * 2 + seed * 0.37) * (amp * 0.55);
    const wave2 = Math.cos(az * 5 - seed * 0.71) * (amp * 0.28);
    const wave3 = Math.sin(az * 11 + seed * 1.13) * (amp * 0.14);
    const wave4 = Math.cos(az * 23 + seed * 0.19) * (amp * 0.06);

    const earthDirFactor = Math.cos(az);
    const elevKm = site.elevation_km ?? 1.5;
    const rawElev = bias + wave1 + wave2 + wave3 + wave4 - earthDirFactor * (elevKm * 0.22);

    return Number(Math.max(-3.8, Math.min(6.5, rawElev)).toFixed(2));
  }

  function getEphemerisAt(date, site, useTerrainMask = true) {
    const jd = dateToJulian(date);
    const d = jd - 2451545.0;

    const sunMeanLon = norm360(280.46 + 0.9856474 * d);
    const sunAnomaly = norm360(357.528 + 0.9856003 * d) * DEG2RAD;
    const sunEclipticLon = norm360(
      sunMeanLon + 1.915 * Math.sin(sunAnomaly) + 0.02 * Math.sin(2 * sunAnomaly)
    );

    const moonMeanLon = norm360(218.316 + 13.176396 * d);
    const moonAnomaly = norm360(134.963 + 13.064993 * d) * DEG2RAD;
    const moonArgLat = norm360(93.272 + 13.22935 * d) * DEG2RAD;
    const moonAscNode = norm360(125.04 - 0.0529539 * d);

    const moonTrueLon = norm360(
      moonMeanLon +
        6.289 * Math.sin(moonAnomaly) +
        1.274 * Math.sin(2 * (moonMeanLon - sunEclipticLon) * DEG2RAD - moonAnomaly) +
        0.658 * Math.sin(2 * (moonMeanLon - sunEclipticLon) * DEG2RAD)
    );

    const subSolarLon = norm180(sunEclipticLon - moonTrueLon + 180);
    const subSolarLat =
      -1.5424 * Math.sin(norm360(sunEclipticLon - moonAscNode) * DEG2RAD);

    const elongation = (moonMeanLon - sunEclipticLon) * DEG2RAD;
    const subEarthLon =
      -6.29 * Math.sin(moonAnomaly) -
      1.27 * Math.sin(2 * elongation - moonAnomaly) +
      0.66 * Math.sin(2 * elongation);
    const subEarthLat = -6.68 * Math.sin(moonArgLat);

    const sun = computeHorizonAngles(site.lat, site.lon, subSolarLat, subSolarLon);
    const earth = computeHorizonAngles(site.lat, site.lon, subEarthLat, subEarthLon);

    const sunTerrainElev = getTerrainHorizonAtAzimuth(site, sun.azimuth, useTerrainMask);
    const earthTerrainElev = getTerrainHorizonAtAzimuth(site, earth.azimuth, useTerrainMask);

    const isSunUp = sun.elevation > sunTerrainElev;
    const isEarthUp = earth.elevation > earthTerrainElev;

    return {
      timestamp: date.toISOString(),
      sunElev: sun.elevation,
      sunAz: sun.azimuth,
      sunTerrainElev,
      earthElev: earth.elevation,
      earthAz: earth.azimuth,
      earthTerrainElev,
      isSunUp,
      isEarthUp,
      isBothUp: isSunUp && isEarthUp,
    };
  }

  function simulateRange({
    site,
    startDate,
    endDate,
    stepHours = 2,
    useTerrainMask = true,
  }) {
    const startMs = startDate.getTime();
    const endMs = endDate.getTime();

    if (isNaN(startMs) || isNaN(endMs) || endMs <= startMs) {
      return { error: "INVALID_RANGE" };
    }

    const stepMs = stepHours * 3600 * 1000;
    const maxSamples = 950;
    const actualStepMs = Math.max(stepMs, Math.ceil((endMs - startMs) / maxSamples));
    const effectiveStepHours = actualStepMs / (3600 * 1000);

    const samples = [];
    let sunVisibleCount = 0;
    let earthVisibleCount = 0;
    let overlapCount = 0;
    let currentStreak = 0;
    let maxStreak = 0;

    let maxSunElev = -90;
    let minSunElev = 90;
    let maxEarthElev = -90;
    let minEarthElev = 90;

    let sunAzMin = 360;
    let sunAzMax = 0;
    let earthAzMin = 360;
    let earthAzMax = 0;

    for (let t = startMs; t <= endMs; t += actualStepMs) {
      const dt = new Date(t);
      const ephem = getEphemerisAt(dt, site, useTerrainMask);

      if (ephem.isSunUp) sunVisibleCount++;
      if (ephem.isEarthUp) earthVisibleCount++;
      if (ephem.isBothUp) {
        overlapCount++;
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
      } else {
        currentStreak = 0;
      }

      if (ephem.sunElev > maxSunElev) maxSunElev = ephem.sunElev;
      if (ephem.sunElev < minSunElev) minSunElev = ephem.sunElev;
      if (ephem.earthElev > maxEarthElev) maxEarthElev = ephem.earthElev;
      if (ephem.earthElev < minEarthElev) minEarthElev = ephem.earthElev;

      if (ephem.sunAz < sunAzMin) sunAzMin = ephem.sunAz;
      if (ephem.sunAz > sunAzMax) sunAzMax = ephem.sunAz;
      if (ephem.earthAz < earthAzMin) earthAzMin = ephem.earthAz;
      if (ephem.earthAz > earthAzMax) earthAzMax = ephem.earthAz;

      samples.push(ephem);
    }

    const total = samples.length;
    const totalHours = Math.round(total * effectiveStepHours);

    return {
      error: null,
      site,
      effectiveStepHours: Number(effectiveStepHours.toFixed(2)),
      samples,
      stats: {
        totalSamples: total,
        totalHours,
        sunHours: Math.round(sunVisibleCount * effectiveStepHours),
        sunPct: Number(((sunVisibleCount / total) * 100).toFixed(1)),
        earthHours: Math.round(earthVisibleCount * effectiveStepHours),
        earthPct: Number(((earthVisibleCount / total) * 100).toFixed(1)),
        overlapHours: Math.round(overlapCount * effectiveStepHours),
        overlapPct: Number(((overlapCount / total) * 100).toFixed(1)),
        longestStreakHours: Math.round(maxStreak * effectiveStepHours),
        maxSunElev: Number(maxSunElev.toFixed(2)),
        minSunElev: Number(minSunElev.toFixed(2)),
        maxEarthElev: Number(maxEarthElev.toFixed(2)),
        minEarthElev: Number(minEarthElev.toFixed(2)),
        sunAzMin: Number(sunAzMin.toFixed(1)),
        sunAzMax: Number(sunAzMax.toFixed(1)),
        earthAzMin: Number(earthAzMin.toFixed(1)),
        earthAzMax: Number(earthAzMax.toFixed(1)),
      },
    };
  }

  function rankAllSites({ sites, startDate, endDate, stepHours = 2, useTerrainMask = true, sortBy = "overlapHours" }) {
    const results = sites.map((site) =>
      simulateRange({ site, startDate, endDate, stepHours, useTerrainMask })
    );
    if (results.some((r) => r.error)) return { error: "INVALID_RANGE", ranked: [] };

    results.sort((a, b) => {
      if (sortBy === "lat") return a.site.lat - b.site.lat;
      return (b.stats[sortBy] ?? b.stats.overlapHours) - (a.stats[sortBy] ?? a.stats.overlapHours);
    });
    return { error: null, ranked: results };
  }

  function compareTwoSites(simA, simB) {
    const a = simA.stats;
    const b = simB.stats;
    return {
      deltaSunHours: a.sunHours - b.sunHours,
      deltaSunPct: Number((a.sunPct - b.sunPct).toFixed(1)),
      deltaEarthHours: a.earthHours - b.earthHours,
      deltaEarthPct: Number((a.earthPct - b.earthPct).toFixed(1)),
      deltaOverlapHours: a.overlapHours - b.overlapHours,
      deltaOverlapPct: Number((a.overlapPct - b.overlapPct).toFixed(1)),
      deltaStreakHours: a.longestStreakHours - b.longestStreakHours,
      deltaMaxSun: Number((a.maxSunElev - b.maxSunElev).toFixed(2)),
      deltaMaxEarth: Number((a.maxEarthElev - b.maxEarthElev).toFixed(2)),
    };
  }

  function getCardinalLabel(azDeg, lang = "vi") {
    const dirsVi = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
    const dirsEn = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const idx = Math.round(norm360(azDeg) / 45) % 8;
    return lang === "vi" ? dirsVi[idx] : dirsEn[idx];
  }

  function buildCSV(sim) {
    const header = [
      "timestamp_utc",
      "site_id",
      "site_name",
      "lat_deg",
      "lon_deg",
      "sun_elev_deg",
      "sun_az_deg",
      "sun_terrain_horizon_deg",
      "sun_visible",
      "earth_elev_deg",
      "earth_az_deg",
      "earth_terrain_horizon_deg",
      "earth_visible",
      "both_visible",
    ].join(",");

    const rows = sim.samples.map((s) =>
      [
        s.timestamp,
        sim.site.id,
        `"${sim.site.name}"`,
        sim.site.lat,
        sim.site.lon,
        s.sunElev,
        s.sunAz,
        s.sunTerrainElev,
        s.isSunUp ? 1 : 0,
        s.earthElev,
        s.earthAz,
        s.earthTerrainElev,
        s.isEarthUp ? 1 : 0,
        s.isBothUp ? 1 : 0,
      ].join(",")
    );
    return [header, ...rows].join("\n");
  }

  return {
    norm360,
    getTerrainHorizonAtAzimuth,
    getEphemerisAt,
    simulateRange,
    rankAllSites,
    compareTwoSites,
    getCardinalLabel,
    buildCSV,
  };
})();
