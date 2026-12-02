/**
 * Lunar Landing Site Navigator
 * Module: app.js
 * Multi-Section Navigation (Home Overview, Horizon Simulator, Head-to-Head, Polar Charts, Ranking, Terrain/Sources)
 */

const EMBEDDED_SITES_DATA = {
  "metadata": {
    "dataset_name": "NASA Artemis III & CLPS South Pole Landing Sites",
    "coordinate_system": "Selenographic (IAU Mean Earth/Polar Axis, East-Positive Longitude)",
    "sources": [
      {
        "id": "jpl-horizons",
        "code": "NASA-JPL-01",
        "title_en": "NASA JPL Horizons Ephemeris System",
        "title_vi": "Hệ thống Lịch thiên văn NASA JPL Horizons",
        "name": "NASA Jet Propulsion Laboratory (JPL)",
        "url": "https://ssd.jpl.nasa.gov/horizons/",
        "desc_en": "High-precision topocentric solar and Earth ephemerides for selenographic landing coordinates.",
        "desc_vi": "Hệ thống tính toán lịch thiên văn chuẩn NASA xác định góc cao tâm và phương vị Mặt Trời/Trái Đất."
      },
      {
        "id": "horizons-docs",
        "code": "NASA-JPL-02",
        "title_en": "JPL Horizons Observer Manual & Coordinate Conventions",
        "title_vi": "Tài liệu Quy ước Tọa độ Quan sát JPL Horizons",
        "name": "NASA Solar System Dynamics",
        "url": "https://ssd.jpl.nasa.gov/horizons/manual.html",
        "desc_en": "Official observer azimuth, elevation, and UTC timing standards on the lunar surface.",
        "desc_vi": "Quy ước chuẩn về góc phương vị, độ cao tâm thiên thể và chuẩn thời gian UTC trên Mặt Trăng."
      },
      {
        "id": "moon-trek",
        "code": "NASA-LRO-03",
        "title_en": "NASA Moon Trek Portal (LRO LOLA Elevation Data)",
        "title_vi": "Cổng Bản đồ Địa hình NASA Moon Trek (LRO LOLA DEM)",
        "name": "NASA Lunar Reconnaissance Orbiter (LRO)",
        "url": "https://trek.nasa.gov/moon/",
        "desc_en": "High-resolution LRO LOLA digital elevation models (DEM) for 2m observer terrain horizon profiles and crater depths.",
        "desc_vi": "Dữ liệu độ cao số LRO LOLA DEM tái tạo đường chân trời địa hình từ độ cao 2 m và độ sâu lòng hố."
      }
    ]
  },
  "sites": [
    {
      "id": "athena-im2",
      "name": "Athena (Mons Mouton)",
      "short_name": "Athena",
      "run_code": "Run B2",
      "lat": -84.79,
      "lon": 29.10,
      "elevation_km": 3.45,
      "crater_depth_km": 2.80,
      "terrain_horizon_sun_deg": 0.4,
      "terrain_horizon_earth_deg": -1.4,
      "terrain_seed": 11,
      "terrain_bias": -0.3,
      "terrain_amp": 2.1,
      "region_type_en": "Elevated plateau near Mons Mouton; negative horizon drop-off allows sub-0° visibility",
      "region_type_vi": "Cao nguyên cao gần Mons Mouton; chân trời địa hình âm (-1,4°) giúp vẫn thấy thiên thể dưới 0°"
    },
    {
      "id": "odysseus-im1",
      "name": "Odysseus (Malapert A)",
      "short_name": "Odysseus",
      "run_code": "Run A1",
      "lat": -80.13,
      "lon": 1.44,
      "elevation_km": 1.15,
      "crater_depth_km": 3.20,
      "terrain_horizon_sun_deg": 1.6,
      "terrain_horizon_earth_deg": 1.1,
      "terrain_seed": 23,
      "terrain_bias": 1.4,
      "terrain_amp": 2.4,
      "region_type_en": "Cratered highlands near Malapert A with surrounding rim ridges",
      "region_type_vi": "Vùng cao nguyên gần miệng hố Malapert A có các dải vách hố nhấp nhô bao quanh"
    },
    {
      "id": "shackleton-ridge",
      "name": "Shackleton Connecting Ridge",
      "short_name": "Shackleton",
      "run_code": "Art-01",
      "lat": -89.45,
      "lon": 137.40,
      "elevation_km": 1.45,
      "crater_depth_km": 4.20,
      "terrain_horizon_sun_deg": 0.3,
      "terrain_horizon_earth_deg": 0.5,
      "terrain_seed": 37,
      "terrain_bias": -0.2,
      "terrain_amp": 1.6,
      "region_type_en": "High-illumination ridge bordering 4.2 km deep Shackleton crater",
      "region_type_vi": "Sống núi nối sát miệng hố Shackleton sâu 4,2 km, tỷ lệ nắng cực cao"
    },
    {
      "id": "malapert-massif",
      "name": "Malapert Massif",
      "short_name": "Malapert",
      "run_code": "Art-02",
      "lat": -85.98,
      "lon": 0.20,
      "elevation_km": 4.85,
      "crater_depth_km": 3.50,
      "terrain_horizon_sun_deg": 0.2,
      "terrain_horizon_earth_deg": -0.9,
      "terrain_seed": 41,
      "terrain_bias": -0.6,
      "terrain_amp": 1.8,
      "region_type_en": "5 km massif on prime meridian with unobstructed Earth horizon",
      "region_type_vi": "Khối núi cao gần 5 km trên kinh tuyến 0°, đường chân trời hướng Trái Đất cực thoáng"
    },
    {
      "id": "peak-near-shackleton",
      "name": "Peak Near Shackleton",
      "short_name": "Peak Shackleton",
      "run_code": "Art-03",
      "lat": -88.80,
      "lon": 123.60,
      "elevation_km": 1.82,
      "crater_depth_km": 3.80,
      "terrain_horizon_sun_deg": 0.2,
      "terrain_horizon_earth_deg": 0.4,
      "terrain_seed": 53,
      "terrain_bias": -0.1,
      "terrain_amp": 1.5,
      "region_type_en": "Elevated polar peak with wide 360° horizon clearance",
      "region_type_vi": "Đỉnh núi cao vùng cực Nam với tầm nhìn chân trời 360° thông thoáng"
    },
    {
      "id": "faustini-rim-a",
      "name": "Faustini Rim A",
      "short_name": "Faustini A",
      "run_code": "Art-04",
      "lat": -87.30,
      "lon": 77.50,
      "elevation_km": 0.95,
      "crater_depth_km": 2.90,
      "terrain_horizon_sun_deg": 0.9,
      "terrain_horizon_earth_deg": 1.1,
      "terrain_seed": 67,
      "terrain_bias": 0.8,
      "terrain_amp": 2.0,
      "region_type_en": "Crater rim adjacent to Permanently Shadowed Region (PSR)",
      "region_type_vi": "Vành hố nằm sát vùng tối vĩnh cửu (PSR) chứa băng nước"
    },
    {
      "id": "de-gerlache-rim-1",
      "name": "De Gerlache Rim 1",
      "short_name": "De Gerlache 1",
      "run_code": "Art-05",
      "lat": -88.48,
      "lon": -68.50,
      "elevation_km": 1.20,
      "crater_depth_km": 3.10,
      "terrain_horizon_sun_deg": 0.6,
      "terrain_horizon_earth_deg": 0.7,
      "terrain_seed": 79,
      "terrain_bias": 0.4,
      "terrain_amp": 1.7,
      "region_type_en": "Western South Pole rim with favorable Earth libration",
      "region_type_vi": "Vành hố phía Tây cực Nam đón góc nhìn Trái Đất thuận lợi"
    },
    {
      "id": "haworth",
      "name": "Haworth Region",
      "short_name": "Haworth",
      "run_code": "Art-06",
      "lat": -87.45,
      "lon": -5.10,
      "elevation_km": 0.75,
      "crater_depth_km": 3.40,
      "terrain_horizon_sun_deg": 1.1,
      "terrain_horizon_earth_deg": 0.9,
      "terrain_seed": 89,
      "terrain_bias": 0.9,
      "terrain_amp": 2.2,
      "region_type_en": "Ancient polar crater rim near 0° longitude",
      "region_type_vi": "Vành hố cổ đại gần kinh tuyến gốc 0°"
    },
    {
      "id": "nobile-rim-1",
      "name": "Nobile Rim 1",
      "short_name": "Nobile 1",
      "run_code": "Art-07",
      "lat": -85.20,
      "lon": 53.50,
      "elevation_km": 1.35,
      "crater_depth_km": 2.75,
      "terrain_horizon_sun_deg": 0.7,
      "terrain_horizon_earth_deg": 0.9,
      "terrain_seed": 97,
      "terrain_bias": 0.5,
      "terrain_amp": 1.9,
      "region_type_en": "Lower polar latitude offering higher peak Sun elevation",
      "region_type_vi": "Vĩ độ thấp hơn giúp góc cao Mặt Trời đạt đỉnh lớn hơn"
    },
    {
      "id": "leibnitz-beta",
      "name": "Leibnitz Beta Plateau",
      "short_name": "Leibnitz Beta",
      "run_code": "Art-08",
      "lat": -85.40,
      "lon": 31.20,
      "elevation_km": 2.90,
      "crater_depth_km": 2.60,
      "terrain_horizon_sun_deg": 0.3,
      "terrain_horizon_earth_deg": -0.4,
      "terrain_seed": 109,
      "terrain_bias": -0.2,
      "terrain_amp": 1.6,
      "region_type_en": "Broad elevated plateau with steady Earth visibility",
      "region_type_vi": "Cao nguyên rộng và cao, tầm nhìn Trái Đất ổn định"
    }
  ]
};

const I18N = {
  vi: {
    nav_home: "🏠 Trang chủ",
    nav_horizon: "🔭 Mô phỏng Chân trời",
    nav_h2h: "⚖ So sánh đối đầu",
    nav_charts: "📈 Biểu đồ & Radar 360°",
    nav_ranking: "🏆 Bảng xếp hạng",
    nav_crater: "🕳 Địa hình & Dữ liệu NASA",
    home_kicker: "NASA SPACE APPS CHALLENGE · THEME D05",
    home_title: "Lunar Landing Site Navigator",
    home_subtitle:
      "Hệ thống mô phỏng thiên văn học và phân tích địa hình Cực Nam Mặt Trăng giúp xác định các khung thời gian vàng (UTC) để tàu đổ bộ quan sát đồng thời Mặt Trời (duy trì năng lượng pin mặt trời) và Trái Đất (duy trì liên lạc trực tiếp).",
    home_btn_start: "🚀 Bắt đầu mô phỏng Chân trời →",
    home_btn_compare: "⚖ So sánh các bãi đáp NASA",
    home_btn_github: "Mã nguồn GitHub ↗",
    goal_badge: "01 · MỤC TIÊU HƯỚNG ĐẾN",
    goal_title: "Giải quyết bài toán sinh tồn & liên lạc tại Cực Nam",
    goal_desc:
      "Tại vùng Cực Nam Mặt Trăng (Artemis III & CLPS), Mặt Trời và Trái Đất luôn di chuyển sát đường chân trời và dễ bị che khuất bởi các vách miệng hố sâu. Ứng dụng giúp kỹ sư sứ mệnh và nhà nghiên cứu:",
    goal_li_1:
      "<strong>Tối ưu hóa cửa sổ kép (Dual-Visibility):</strong> Tính chính xác số giờ thấy đồng thời Mặt Trời (sạc pin, sưởi ấm) và Trái Đất (truyền dữ liệu trực tiếp không cần vệ tinh chuyển tiếp).",
    goal_li_2:
      "<strong>Mô phỏng địa hình 360° thực tế:</strong> Tích hợp dữ liệu độ cao số <strong>NASA LRO LOLA DEM</strong> từ tầm nhìn camera cao 2 m, giải thích hiện tượng vẫn thấy thiên thể ở góc cao âm (ví dụ -1,4°) trên các cao nguyên như Mons Mouton.",
    goal_li_3:
      "<strong>Hỗ trợ ra quyết định đa tiêu chí:</strong> Đánh giá 10 bãi đáp tiềm năng của NASA hoặc nhập tọa độ Selenographic tùy ý cho bất kỳ năm nào (1970–2100).",
    guide_badge: "02 · HƯỚNG DẪN SỬ DỤNG",
    guide_title: "Khám phá từng phân hệ trên thanh Menu",
    guide_step_1:
      "<strong>🔭 Mô phỏng Chân trời:</strong> Chọn bãi đáp (Athena, Odysseus, Shackleton...) hoặc bấm <em>⚙ Tùy chỉnh UTC / Tọa độ</em>. Kéo thanh trượt UTC hoặc bấm <em>▶ Chạy</em> để xem Mặt Trời & Trái Đất di chuyển qua đường chân trời màu cát.",
    guide_step_2:
      "<strong>⚖ So sánh đối đầu:</strong> Chọn <strong>Điểm đáp A</strong> và <strong>Điểm đáp B</strong> để xem chênh lệch giờ nắng, giờ liên lạc, chuỗi liên tục dài nhất và biểu đồ chồng quỹ đạo.",
    guide_step_3:
      "<strong>📈 Biểu đồ & Radar 360°:</strong> Theo dõi đồ thị góc cao theo thời gian, biểu đồ cực Polar Sky-Plot và dải trạng thái quan sát liên tục.",
    guide_step_4:
      "<strong>🏆 Bảng xếp hạng & Xuất dữ liệu:</strong> Sắp xếp cả 10 bãi đáp NASA theo từng tiêu chí, bấm vào một dòng để nạp nhanh tọa độ, hoặc tải báo cáo <strong>CSV / JSON</strong> ở thanh công cụ trên cùng.",
    git_badge: "03 · NGUỒN GITHUB & DỮ LIỆU MỞ",
    git_title: "Kiến trúc thuần Client-Side & Kho lưu trữ GitHub",
    git_desc:
      "Dự án được phát triển theo kiến trúc Web tĩnh chuẩn mở (Vanilla HTML5, CSS3, JavaScript ES6 Canvas), không phụ thuộc thư viện nặng, chạy mượt mà trực tiếp trên trình duyệt hoặc GitHub Pages.",
    git_open_link: "Mở Repository trên GitHub ↗",
    git_nasa_sources: "Xem nguồn dữ liệu NASA →",
    btn_open_globe: "🌕 Địa cầu",
    btn_return_snapshot: "Trở về giao diện chính",
    globe_hint: "Kéo để xoay Mặt Trăng · Bấm vào điểm sáng cực Nam để chọn bãi đáp",
    lbl_year: "Năm:",
    lbl_dem: "LOLA DEM",
    horizon_heading: "Chân trời tại điểm đáp",
    pill_sun: "Nhìn về Mặt Trời",
    pill_earth: "Nhìn về Trái Đất",
    pill_both: "Cả Trái Đất & Mặt Trời",
    lbl_scrub: "Mốc UTC:",
    horizon_caption:
      "Đường màu cát là chân trời địa hình từ độ cao 2 m. Nét đứt 0° là mặt phẳng ngang; một thiên thể vẫn có thể nhìn thấy ở độ cao âm nếu chân trời địa hình thấp hơn.",
    kicker: "CỰC NAM MẶT TRĂNG",
    hero_question: "Ở đâu có thể thấy cả Mặt Trời và Trái Đất?",
    btn_custom_toggle: "⚙ Tùy chỉnh UTC / Tọa độ",
    custom_box_title: "Tham số mô phỏng tùy chỉnh (UTC & Tọa độ Lat/Lon)",
    btn_apply_custom: "Áp dụng tính toán",
    lbl_start_utc: "Bắt đầu (UTC):",
    lbl_end_utc: "Kết thúc (UTC):",
    lbl_step_hr: "Bước nhảy thời gian:",
    lbl_coord_mode: "Chế độ tọa độ:",
    lbl_custom_lat: "Vĩ độ (Latitude °, -90 đến 90):",
    lbl_custom_lon: "Kinh độ (Longitude °, -180 đến 180):",
    metric_desc: "thấy đồng thời Mặt Trời và Trái Đất",
    period_month: "Tháng 11 (30 ngày)",
    link_h2h: "⚖ So sánh đối đầu 2 địa điểm →",
    link_compare_all: "📊 Bảng xếp hạng cả 10 địa điểm →",
    dtab_h2h: "⚖ So sánh đối đầu (A vs B)",
    sub_h2h: "Đối chiếu trực tiếp hiệu suất chiếu sáng Mặt Trời và tầm nhìn Trái Đất giữa hai bãi đáp bất kỳ.",
    dtab_charts: "📈 Biểu đồ quỹ đạo & Radar 360°",
    btn_back_horizon: "← Đổi bãi đáp / Khung giờ UTC",
    dtab_rank: "🏆 Bảng xếp hạng 10 bãi đáp NASA",
    dtab_crater: "🕳 Độ sâu đáy hố & Đường chân trời 0°",
    dtab_sources: "🛰 Nguồn dữ liệu NASA chính thống",
    sub_sources: "Các kho dữ liệu lịch thiên văn và địa hình số (DEM) làm cơ sở tính toán cho ứng dụng.",
    lbl_site_a: "Điểm đáp A:",
    lbl_site_b: "Điểm đáp B:",
    btn_swap: "⇄ Đảo vị trí A / B",
    chart_h2h_title: "So sánh biến thiên độ cao Mặt Trời & Trái Đất giữa Điểm A và Điểm B",
    th_metric: "Chỉ tiêu phân tích",
    th_diff: "Chênh lệch (A − B)",
    chart_elev_title: "Biến thiên độ cao Mặt Trời & Trái Đất theo thời gian (UTC)",
    chart_radar_title: "Biểu đồ cực 360° (Polar Sky-Plot)",
    chart_strip_title: "Dải trạng thái quan sát liên tục (Visibility Timeline Strip)",
    rank_hint: "Bấm vào một dòng bất kỳ để nạp tọa độ đó sang mục Mô phỏng Chân trời.",
    lbl_sort_by: "Sắp xếp theo:",
    th_site: "Địa điểm hạ cánh",
    th_coord: "Tọa độ",
    th_elev: "Độ cao / Đáy hố",
    th_sun: "Thấy Mặt Trời",
    th_earth: "Thấy Trái Đất",
    th_streak: "Chuỗi liên tục",
    th_both: "Đồng thời cả hai",
    crater_title: "Vì sao đứng trên cao nguyên/vành hố lại thấy thiên thể ở độ cao âm?",
    crater_explain:
      "Khi tàu đổ bộ đứng trên khối núi cao (như Mons Mouton hay Malapert) nhìn xuống lòng hố sâu hàng km, đường chân trời địa hình thực tế nằm thấp hơn mặt phẳng ngang 0° (ví dụ -1,4°). Nhờ vậy, Trái Đất hoặc Mặt Trời ở góc -0,2° vẫn nằm phía trên đường màu cát và liên lạc bình thường.",
    lbl_rim: "Góc chân trời địa hình:",
    lbl_depth: "Độ sâu đáy hố liền kề:",
  },
  en: {
    nav_home: "🏠 Home",
    nav_horizon: "🔭 Horizon Simulator",
    nav_h2h: "⚖ Head-to-Head",
    nav_charts: "📈 Charts & 360° Radar",
    nav_ranking: "🏆 Ranking",
    nav_crater: "🕳 Terrain & NASA Data",
    home_kicker: "NASA SPACE APPS CHALLENGE · THEME D05",
    home_title: "Lunar Landing Site Navigator",
    home_subtitle:
      "An astronomical ephemeris and Lunar South Pole terrain analyzer designed to identify optimal UTC windows where landers can simultaneously see the Sun (solar power) and Earth (direct-to-Earth communication).",
    home_btn_start: "🚀 Launch Horizon Simulator →",
    home_btn_compare: "⚖ Compare NASA Landing Sites",
    home_btn_github: "GitHub Repository ↗",
    goal_badge: "01 · MISSION OBJECTIVES",
    goal_title: "Solving Power & Direct-to-Earth Visibility at the South Pole",
    goal_desc:
      "At the Lunar South Pole (Artemis III & CLPS), the Sun and Earth skim close to the horizon and are frequently occluded by deep crater rims. This tool enables mission planners and researchers to:",
    goal_li_1:
      "<strong>Optimize Dual-Visibility Windows:</strong> Accurately compute hours when both the Sun (power/thermal) and Earth (line-of-sight telemetry) are simultaneously visible.",
    goal_li_2:
      "<strong>Simulate 360° LOLA DEM Terrain:</strong> Integrates <strong>NASA LRO LOLA DEM</strong> profiles from a 2m observer height, demonstrating sub-0° visibility (e.g., -1.4°) on elevated massifs like Mons Mouton.",
    goal_li_3:
      "<strong>Multi-Criteria Site Evaluation:</strong> Benchmark 10 candidate NASA South Pole sites or simulate custom selenographic coordinates for any year (1970–2100).",
    guide_badge: "02 · USER GUIDE",
    guide_title: "How to Navigate Each Module in the Menu",
    guide_step_1:
      "<strong>🔭 Horizon Simulator:</strong> Select a site (Athena, Odysseus, Shackleton...) or click <em>⚙ Custom UTC / Coords</em>. Scrub the UTC slider or press <em>▶ Play</em> to watch the Sun & Earth move across the sand-colored terrain horizon.",
    guide_step_2:
      "<strong>⚖ Head-to-Head:</strong> Pick <strong>Site A</strong> and <strong>Site B</strong> to compare solar hours, Earth contact, longest continuous streaks, and overlaid elevation curves.",
    guide_step_3:
      "<strong>📈 Charts & 360° Radar:</strong> Inspect elevation-vs-time plots, 360° Polar Sky-Plots, and continuous visibility timeline strips.",
    guide_step_4:
      "<strong>🏆 Ranking & Data Exports:</strong> Sort all 10 NASA sites by key metrics, click any row to load it into the simulator, or export <strong>CSV / JSON</strong> reports from the top bar.",
    git_badge: "03 · GITHUB SOURCE & OPEN ARCHITECTURE",
    git_title: "Zero-Dependency Client-Side Engine & GitHub Source",
    git_desc:
      "Built with pure, open web standards (Vanilla HTML5, CSS3, ES6 Canvas) with zero external heavy dependencies—ready to run locally or deploy directly via GitHub Pages.",
    git_open_link: "Open GitHub Repository ↗",
    git_nasa_sources: "View NASA Data Sources →",
    btn_open_globe: "🌕 Globe",
    btn_return_snapshot: "Return to main view",
    globe_hint: "Drag to rotate the Moon · Click a glowing South Pole pin to select landing site",
    lbl_year: "Year:",
    lbl_dem: "LOLA DEM",
    horizon_heading: "Horizon at landing site",
    pill_sun: "Look toward Sun",
    pill_earth: "Look toward Earth",
    pill_both: "Both Earth & Sun",
    lbl_scrub: "UTC Time:",
    horizon_caption:
      "The sand-colored line is the terrain horizon from 2 m height. The dashed 0° line is the horizontal plane; a celestial body remains visible at negative elevation if the terrain horizon is lower.",
    kicker: "LUNAR SOUTH POLE",
    hero_question: "Where can both the Sun and Earth be seen?",
    btn_custom_toggle: "⚙ Custom UTC / Coords",
    custom_box_title: "Custom Simulation Parameters (UTC & Lat/Lon Coordinates)",
    btn_apply_custom: "Apply Simulation",
    lbl_start_utc: "Start (UTC):",
    lbl_end_utc: "End (UTC):",
    lbl_step_hr: "Time Step:",
    lbl_coord_mode: "Coordinate Mode:",
    lbl_custom_lat: "Latitude (°, -90 to 90):",
    lbl_custom_lon: "Longitude (°, -180 to 180):",
    metric_desc: "simultaneous Sun and Earth visibility",
    period_month: "November (30 days)",
    link_h2h: "⚖ Head-to-Head Site Comparison →",
    link_compare_all: "📊 Rank all 10 South Pole sites →",
    dtab_h2h: "⚖ Head-to-Head Comparison (A vs B)",
    sub_h2h: "Directly compare solar illumination and Earth line-of-sight performance between any two landing sites.",
    dtab_charts: "📈 Trajectory & 360° Polar Radar",
    btn_back_horizon: "← Change Site / UTC Window",
    dtab_rank: "🏆 All 10 NASA Sites Ranking",
    dtab_crater: "🕳 Crater Floor Depth & 0° Horizon",
    dtab_sources: "🛰 Official NASA Data Sources",
    sub_sources: "Official ephemeris and digital elevation model (DEM) repositories powering the calculations.",
    lbl_site_a: "Site A:",
    lbl_site_b: "Site B:",
    btn_swap: "⇄ Swap A / B",
    chart_h2h_title: "Overlaid Sun & Earth Elevation Comparison: Site A vs Site B",
    th_metric: "Analytical Metric",
    th_diff: "Difference (A − B)",
    chart_elev_title: "Solar & Earth Elevation Angle vs. Time (UTC)",
    chart_radar_title: "360° Azimuth / Elevation Polar Sky-Plot",
    chart_strip_title: "Continuous Visibility Status Strip (UTC)",
    rank_hint: "Click any row to load that site into the Horizon Simulator.",
    lbl_sort_by: "Sort by:",
    th_site: "Landing Site",
    th_coord: "Coordinates",
    th_elev: "Elev / Crater",
    th_sun: "Sun Visible",
    th_earth: "Earth Visible",
    th_streak: "Max Streak",
    th_both: "Both Visible",
    crater_title: "Why can a body be seen below 0° from an elevated ridge or plateau?",
    crater_explain:
      "When a lander sits on an elevated massif (such as Mons Mouton or Malapert) overlooking a deep crater basin, the true terrain horizon dips below the 0° horizontal plane (e.g., -1.4°). Thus Earth or the Sun at -0.2° stays above the sand-colored terrain profile.",
    lbl_rim: "Terrain horizon angle:",
    lbl_depth: "Adjacent crater depth:",
  },
};

let currentLang = "vi";
let sitesData = null;
let selectedSiteId = "athena-im2";
let compareSiteAId = "athena-im2";
let compareSiteBId = "odysseus-im1";
let horizonMode = "sun";
let periodMode = "w1";
let selectedYear = 2026;
let currentSim = null;
let scrubIndex = 0;
let playTimer = null;

let globeRotLon = 15;
let globeRotLat = -35;
let isDraggingGlobe = false;
let lastMouseX = 0;
let lastMouseY = 0;
let globeSitePins = [];

async function initApp() {
  drawStarfieldBackground();
  window.addEventListener("resize", () => {
    drawStarfieldBackground();
    if (currentSim) {
      renderHorizonView();
      renderChartsView();
      renderHeadToHeadComparison();
    }
  });

  try {
    const res = await fetch("./data/sites.json");
    if (!res.ok) throw new Error("HTTP error");
    sitesData = await res.json();
  } catch (err) {
    sitesData = EMBEDDED_SITES_DATA;
  }

  populateDropdowns();
  renderNasaSources();
  updateCraterCrossSection(-1.4, 3.2);
  bindEvents();
  runSimulation();
}

function switchPageView(viewId) {
  document.querySelectorAll(".menu-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-view") === viewId);
  });
  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === viewId);
  });

  // Đợi trình duyệt hiển thị section xong rồi mới vẽ Canvas để tránh lỗi width = 0
  requestAnimationFrame(() => {
    if (viewId === "view-horizon") renderHorizonView();
    if (viewId === "view-h2h") renderHeadToHeadComparison();
    if (viewId === "view-charts") renderChartsView();
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getAllAvailableSites() {
  const list = [...sitesData.sites];
  const lat = parseFloat(document.getElementById("customLatInput").value) || -86.5;
  const lon = parseFloat(document.getElementById("customLonInput").value) || 15.0;
  list.push({
    id: "custom-coord",
    name: currentLang === "vi" ? `Tọa độ tùy chỉnh (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)` : `Custom (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`,
    short_name: currentLang === "vi" ? "Tọa độ tùy chỉnh" : "Custom Site",
    run_code: "Custom",
    lat,
    lon,
    elevation_km: 1.8,
    crater_depth_km: 3.0,
    terrain_horizon_sun_deg: 0.5,
    terrain_horizon_earth_deg: -0.2,
    terrain_seed: 73,
    terrain_bias: 0.1,
    terrain_amp: 1.8,
  });
  return list;
}

function populateDropdowns() {
  const allSites = getAllAvailableSites();
  const ddMain = document.getElementById("allSitesDropdown");
  const ddA = document.getElementById("compareSiteASelect");
  const ddB = document.getElementById("compareSiteBSelect");

  [ddMain, ddA, ddB].forEach((dd) => {
    const prev = dd.value;
    dd.innerHTML = "";
    allSites.forEach((s) => dd.add(new Option(s.name, s.id)));
    if (prev && allSites.some((s) => s.id === prev)) dd.value = prev;
  });

  ddMain.value = selectedSiteId;
  ddA.value = compareSiteAId;
  ddB.value = compareSiteBId;
}

function drawStarfieldBackground() {
  const canvas = document.getElementById("starfieldBg");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const W = canvas.width;
  const H = canvas.height;

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#080b11");
  bgGrad.addColorStop(0.5, "#0d121c");
  bgGrad.addColorStop(1, "#07090e");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W * 0.55, H * 0.5);
  ctx.rotate(-0.42);
  const mwGrad = ctx.createRadialGradient(0, 0, 20, 0, 0, Math.max(W, H) * 0.65);
  mwGrad.addColorStop(0, "rgba(184, 154, 122, 0.14)");
  mwGrad.addColorStop(0.35, "rgba(110, 122, 148, 0.08)");
  mwGrad.addColorStop(1, "rgba(8, 11, 17, 0)");
  ctx.fillStyle = mwGrad;
  ctx.fillRect(-W, -H * 0.35, W * 2, H * 0.7);
  ctx.restore();

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const starCount = Math.floor((W * H) / 4200);
  for (let i = 0; i < starCount; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = rand() < 0.88 ? rand() * 1.1 + 0.3 : rand() * 1.8 + 1.0;
    const alpha = 0.25 + rand() * 0.72;
    ctx.fillStyle = rand() > 0.82 ? `rgba(240, 210, 165, ${alpha})` : `rgba(235, 242, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function bindEvents() {
  document.querySelectorAll(".menu-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      switchPageView(tab.getAttribute("data-view"));
    });
  });

  document.getElementById("brandHomeBtn").addEventListener("click", () => {
    switchPageView("view-home");
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPageView(btn.getAttribute("data-goto"));
    });
  });

  document.getElementById("btnLangVi").addEventListener("click", () => switchLang("vi"));
  document.getElementById("btnLangEn").addEventListener("click", () => switchLang("en"));

  document.getElementById("yearInput").addEventListener("change", (e) => {
    const y = parseInt(e.target.value, 10);
    if (y >= 1970 && y <= 2100) {
      selectedYear = y;
      if (periodMode === "custom") periodMode = "w1";
      runSimulation();
    }
  });
  document.getElementById("terrainMaskCheck").addEventListener("change", runSimulation);

  document.getElementById("btnExportCsv").addEventListener("click", () => {
    if (!currentSim) return;
    const csv = LunarLogic.buildCSV(currentSim);
    downloadFile(csv, `${currentSim.site.id}_ephemeris.csv`, "text/csv;charset=utf-8;");
  });

  document.getElementById("btnExportJson").addEventListener("click", () => {
    if (!currentSim) return;
    const payload = {
      site: currentSim.site,
      stats: currentSim.stats,
      samples: currentSim.samples,
    };
    downloadFile(JSON.stringify(payload, null, 2), `${currentSim.site.id}_report.json`, "application/json");
  });

  document.querySelectorAll("#horizonViewPills .view-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#horizonViewPills .view-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      horizonMode = btn.getAttribute("data-mode");
      renderHorizonView();
    });
  });

  document.getElementById("timeScrubSlider").addEventListener("input", (e) => {
    scrubIndex = parseInt(e.target.value, 10);
    renderHorizonView();
  });

  document.getElementById("btnPlayScrub").addEventListener("click", () => {
    const btn = document.getElementById("btnPlayScrub");
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
      btn.textContent = currentLang === "vi" ? "▶ Chạy" : "▶ Play";
    } else {
      btn.textContent = currentLang === "vi" ? "⏸ Dừng" : "⏸ Pause";
      playTimer = setInterval(() => {
        if (!currentSim || !currentSim.samples.length) return;
        scrubIndex = (scrubIndex + 1) % currentSim.samples.length;
        document.getElementById("timeScrubSlider").value = scrubIndex;
        renderHorizonView();
      }, 180);
    }
  });

  document.querySelectorAll(".site-pills-row .pill-btn[data-site]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("coordSourceMode").value = "preset";
      selectSite(btn.getAttribute("data-site"));
    });
  });

  document.getElementById("allSitesDropdown").addEventListener("change", (e) => {
    document.getElementById("coordSourceMode").value = e.target.value === "custom-coord" ? "custom" : "preset";
    selectSite(e.target.value);
  });

  document.getElementById("btnToggleCustom").addEventListener("click", () => {
    document.getElementById("customControlsBox").classList.toggle("hidden");
  });

  document.getElementById("btnApplyCustom").addEventListener("click", () => {
    periodMode = "custom";
    document.querySelectorAll("#periodPills .pill-btn").forEach((b) => b.classList.remove("active"));
    populateDropdowns();
    if (document.getElementById("coordSourceMode").value === "custom") {
      selectSite("custom-coord");
    } else {
      runSimulation();
    }
  });

  document.querySelectorAll("#periodPills .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#periodPills .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      periodMode = btn.getAttribute("data-period");
      scrubIndex = 0;
      runSimulation();
    });
  });

  document.getElementById("compareSiteASelect").addEventListener("change", (e) => {
    compareSiteAId = e.target.value;
    renderHeadToHeadComparison();
  });

  document.getElementById("compareSiteBSelect").addEventListener("change", (e) => {
    compareSiteBId = e.target.value;
    renderHeadToHeadComparison();
  });

  document.getElementById("btnSwapCompare").addEventListener("click", () => {
    const tmp = compareSiteAId;
    compareSiteAId = compareSiteBId;
    compareSiteBId = tmp;
    document.getElementById("compareSiteASelect").value = compareSiteAId;
    document.getElementById("compareSiteBSelect").value = compareSiteBId;
    renderHeadToHeadComparison();
  });

  document.getElementById("rankSortSelect").addEventListener("change", runSimulation);

  const rimSlider = document.getElementById("rimSlider");
  const depthSlider = document.getElementById("depthSlider");
  const syncCrater = () => {
    const r = parseFloat(rimSlider.value);
    const d = parseFloat(depthSlider.value);
    document.getElementById("rimSliderVal").textContent = `${r.toFixed(1)}°`;
    document.getElementById("depthSliderVal").textContent = `-${d.toFixed(1)} km`;
    updateCraterCrossSection(r, d);
  };
  rimSlider.addEventListener("input", syncCrater);
  depthSlider.addEventListener("input", syncCrater);

  const globeOverlay = document.getElementById("globeOverlay");
  document.getElementById("btnOpenGlobe").addEventListener("click", () => {
    globeOverlay.classList.remove("hidden");
    drawLunarGlobe();
  });
  document.getElementById("btnCloseGlobe").addEventListener("click", () => {
    globeOverlay.classList.add("hidden");
  });

  const globeCanvas = document.getElementById("lunarGlobeCanvas");
  globeCanvas.addEventListener("mousedown", (e) => {
    isDraggingGlobe = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });
  window.addEventListener("mouseup", () => {
    isDraggingGlobe = false;
  });
  window.addEventListener("mousemove", (e) => {
    if (!isDraggingGlobe) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    globeRotLon = (globeRotLon + dx * 0.45) % 360;
    globeRotLat = Math.max(-85, Math.min(85, globeRotLat + dy * 0.45));
    drawLunarGlobe();
  });

  globeCanvas.addEventListener("click", (e) => {
    const rect = globeCanvas.getBoundingClientRect();
    const scaleX = globeCanvas.width / rect.width;
    const scaleY = globeCanvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;
    for (const pin of globeSitePins) {
      if (Math.hypot(mx - pin.x, my - pin.y) <= 14) {
        selectSite(pin.id);
        globeOverlay.classList.add("hidden");
        switchPageView("view-horizon");
        break;
      }
    }
  });
}

function selectSite(siteId) {
  selectedSiteId = siteId;
  compareSiteAId = siteId;
  if (compareSiteBId === siteId) {
    compareSiteBId = siteId === "odysseus-im1" ? "athena-im2" : "odysseus-im1";
  }

  document.querySelectorAll(".site-pills-row .pill-btn[data-site]").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-site") === siteId);
  });
  populateDropdowns();

  const site = getAllAvailableSites().find((s) => s.id === siteId);
  if (site) {
    document.getElementById("rimSlider").value = site.terrain_horizon_earth_deg;
    document.getElementById("depthSlider").value = site.crater_depth_km;
    document.getElementById("rimSliderVal").textContent = `${site.terrain_horizon_earth_deg.toFixed(1)}°`;
    document.getElementById("depthSliderVal").textContent = `-${site.crater_depth_km.toFixed(1)} km`;
    updateCraterCrossSection(site.terrain_horizon_earth_deg, site.crater_depth_km);
  }

  runSimulation();
}

function switchLang(lang) {
  currentLang = lang;
  document.getElementById("btnLangVi").classList.toggle("active", lang === "vi");
  document.getElementById("btnLangEn").classList.toggle("active", lang === "en");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
  });

  populateDropdowns();
  renderNasaSources();
  runSimulation();
}

function getDateWindow() {
  if (periodMode === "custom") {
    const sStr = document.getElementById("customStartUtc").value;
    const eStr = document.getElementById("customEndUtc").value;
    const step = parseInt(document.getElementById("customStepHours").value, 10) || 2;
    const start = new Date(sStr + "Z");
    const end = new Date(eStr + "Z");
    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
      return { start, end, step, label: `${sStr.replace("T", " ")} → ${eStr.replace("T", " ")} UTC` };
    }
  }
  const y = selectedYear;
  if (periodMode === "w1") {
    return {
      start: new Date(`${y}-11-14T00:00:00Z`),
      end: new Date(`${y}-11-20T23:00:00Z`),
      step: 2,
      label: `${y} · UTC (14–20/11)`,
    };
  }
  if (periodMode === "w2") {
    return {
      start: new Date(`${y}-11-21T00:00:00Z`),
      end: new Date(`${y}-11-27T23:00:00Z`),
      step: 2,
      label: `${y} · UTC (21–27/11)`,
    };
  }
  return {
    start: new Date(`${y}-11-01T00:00:00Z`),
    end: new Date(`${y}-11-30T23:00:00Z`),
    step: 4,
    label: `${y} · UTC (01–30/11)`,
  };
}

function runSimulation() {
  if (!sitesData) return;
  const useTerrainMask = document.getElementById("terrainMaskCheck").checked;
  const win = getDateWindow();
  const allSites = getAllAvailableSites();

  const site = allSites.find((s) => s.id === selectedSiteId) || allSites[0];
  const peer = allSites.find((s) => s.id === compareSiteBId) || allSites[1];

  currentSim = LunarLogic.simulateRange({
    site,
    startDate: win.start,
    endDate: win.end,
    stepHours: win.step,
    useTerrainMask,
  });

  const peerSim = LunarLogic.simulateRange({
    site: peer,
    startDate: win.start,
    endDate: win.end,
    stepHours: win.step,
    useTerrainMask,
  });

  const sortBy = document.getElementById("rankSortSelect").value;
  const rankAll = LunarLogic.rankAllSites({
    sites: allSites,
    startDate: win.start,
    endDate: win.end,
    stepHours: win.step,
    useTerrainMask,
    sortBy,
  });

  const slider = document.getElementById("timeScrubSlider");
  slider.max = Math.max(0, currentSim.samples.length - 1);
  if (scrubIndex >= currentSim.samples.length) scrubIndex = 0;
  slider.value = scrubIndex;

  document.getElementById("heroSiteName").textContent = site.name;
  document.getElementById("heroOverlapHours").textContent = currentSim.stats.overlapHours;
  document.getElementById("heroTotalHours").textContent = `/ ${currentSim.stats.totalHours} h · ${site.run_code}`;
  document.getElementById("utcYearLabel").textContent = win.label;
  document.getElementById("h2hUtcBadge").textContent = win.label;
  document.getElementById("chartsSiteSubtitle").textContent =
    currentLang === "vi"
      ? `Đang phân tích bãi đáp: ${site.name} (${win.label})`
      : `Analyzing site: ${site.name} (${win.label})`;

  document.getElementById("heroCompareNote").textContent =
    currentLang === "vi"
      ? `Cùng kỳ này, ${peer.short_name} có ${peerSim.stats.overlapHours} giờ (chênh ${currentSim.stats.overlapHours - peerSim.stats.overlapHours >= 0 ? "+" : ""}${currentSim.stats.overlapHours - peerSim.stats.overlapHours}h).`
      : `In this same window, ${peer.short_name} has ${peerSim.stats.overlapHours} hrs (${currentSim.stats.overlapHours - peerSim.stats.overlapHours >= 0 ? "+" : ""}${currentSim.stats.overlapHours - peerSim.stats.overlapHours}h).`;

  renderHorizonView();
  renderKpiRibbon();
  renderHeadToHeadComparison();
  renderChartsView();
  renderRankingTable(rankAll.ranked);
}

function renderKpiRibbon() {
  const st = currentSim.stats;
  const s = currentSim.site;
  const isVi = currentLang === "vi";

  document.getElementById("kpiRibbon").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-card-label">${isVi ? "Chiếu sáng Mặt Trời" : "Solar Illumination"}</div>
      <div class="kpi-card-val" style="color:#f0c265;">${st.sunHours}h <span style="font-size:0.85rem;">(${st.sunPct}%)</span></div>
      <div class="kpi-card-sub">${isVi ? `Đỉnh: ${st.maxSunElev}° · Az: ${st.sunAzMin}°–${st.sunAzMax}°` : `Peak: ${st.maxSunElev}° · Az: ${st.sunAzMin}°–${st.sunAzMax}°`}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-label">${isVi ? "Tầm nhìn Trái Đất" : "Earth Line-of-Sight"}</div>
      <div class="kpi-card-val" style="color:#67d4f1;">${st.earthHours}h <span style="font-size:0.85rem;">(${st.earthPct}%)</span></div>
      <div class="kpi-card-sub">${isVi ? `Đỉnh: ${st.maxEarthElev}° · Az: ${st.earthAzMin}°–${st.earthAzMax}°` : `Peak: ${st.maxEarthElev}° · Az: ${st.earthAzMin}°–${st.earthAzMax}°`}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-label">${isVi ? "Đồng thời Cả Hai" : "Simultaneous Overlap"}</div>
      <div class="kpi-card-val" style="color:#5cd69c;">${st.overlapHours}h <span style="font-size:0.85rem;">(${st.overlapPct}%)</span></div>
      <div class="kpi-card-sub">${isVi ? `Chuỗi liên tục dài nhất: ${st.longestStreakHours}h` : `Longest streak: ${st.longestStreakHours}h`}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-label">${isVi ? "Địa hình LRO LOLA DEM" : "LOLA DEM Topography"}</div>
      <div class="kpi-card-val">+${s.elevation_km.toFixed(2)} km</div>
      <div class="kpi-card-sub">${isVi ? `Đáy hố kề: -${s.crater_depth_km.toFixed(1)} km · Chân trời TĐ: ${s.terrain_horizon_earth_deg}°` : `Crater: -${s.crater_depth_km.toFixed(1)} km · Earth hor: ${s.terrain_horizon_earth_deg}°`}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-card-label">${isVi ? "Tọa độ Selenographic" : "Selenographic Coords"}</div>
      <div class="kpi-card-val" style="font-size:1.15rem;">${s.lat.toFixed(2)}°, ${s.lon.toFixed(2)}°</div>
      <div class="kpi-card-sub">${isVi ? `Bước tính: ${currentSim.effectiveStepHours}h (${st.totalSamples} mẫu)` : `Step: ${currentSim.effectiveStepHours}h (${st.totalSamples} pts)`}</div>
    </div>
  `;
}

function renderHeadToHeadComparison() {
  if (!sitesData) return;
  const useTerrainMask = document.getElementById("terrainMaskCheck").checked;
  const win = getDateWindow();
  const allSites = getAllAvailableSites();

  const siteA = allSites.find((s) => s.id === compareSiteAId) || allSites[0];
  const siteB = allSites.find((s) => s.id === compareSiteBId) || allSites[1];

  const simA = LunarLogic.simulateRange({ site: siteA, startDate: win.start, endDate: win.end, stepHours: win.step, useTerrainMask });
  const simB = LunarLogic.simulateRange({ site: siteB, startDate: win.start, endDate: win.end, stepHours: win.step, useTerrainMask });
  const diff = LunarLogic.compareTwoSites(simA, simB);
  const isVi = currentLang === "vi";

  const fmtDelta = (val, unit = "") => {
    if (val > 0) return `<span class="delta-pos">+${val}${unit}</span>`;
    if (val < 0) return `<span class="delta-neg">${val}${unit}</span>`;
    return `<span class="delta-neutral">0${unit}</span>`;
  };

  document.getElementById("h2hDeltaCards").innerHTML = `
    <div class="h2h-card">
      <div class="h2h-card-title">${isVi ? "Đồng thời Mặt Trời & Trái Đất" : "Simultaneous Sun & Earth"}</div>
      <div class="h2h-vs-row"><span style="color:#f0c265;">A: ${simA.stats.overlapHours}h (${simA.stats.overlapPct}%)</span> ${fmtDelta(diff.deltaOverlapHours, "h")}</div>
      <div class="h2h-vs-row"><span style="color:#67d4f1;">B: ${simB.stats.overlapHours}h (${simB.stats.overlapPct}%)</span> <span class="delta-neutral">${fmtDelta(diff.deltaOverlapPct, "%")}</span></div>
    </div>
    <div class="h2h-card">
      <div class="h2h-card-title">${isVi ? "Tổng giờ chiếu sáng Mặt Trời" : "Total Solar Visibility"}</div>
      <div class="h2h-vs-row"><span style="color:#f0c265;">A: ${simA.stats.sunHours}h (${simA.stats.sunPct}%)</span> ${fmtDelta(diff.deltaSunHours, "h")}</div>
      <div class="h2h-vs-row"><span style="color:#67d4f1;">B: ${simB.stats.sunHours}h (${simB.stats.sunPct}%)</span> <span class="delta-neutral">${fmtDelta(diff.deltaSunPct, "%")}</span></div>
    </div>
    <div class="h2h-card">
      <div class="h2h-card-title">${isVi ? "Tổng giờ liên lạc Trái Đất" : "Total Earth Visibility"}</div>
      <div class="h2h-vs-row"><span style="color:#f0c265;">A: ${simA.stats.earthHours}h (${simA.stats.earthPct}%)</span> ${fmtDelta(diff.deltaEarthHours, "h")}</div>
      <div class="h2h-vs-row"><span style="color:#67d4f1;">B: ${simB.stats.earthHours}h (${simB.stats.earthPct}%)</span> <span class="delta-neutral">${fmtDelta(diff.deltaEarthPct, "%")}</span></div>
    </div>
    <div class="h2h-card">
      <div class="h2h-card-title">${isVi ? "Chuỗi liên tục dài nhất" : "Longest Continuous Window"}</div>
      <div class="h2h-vs-row"><span style="color:#f0c265;">A: ${simA.stats.longestStreakHours}h</span> ${fmtDelta(diff.deltaStreakHours, "h")}</div>
      <div class="h2h-vs-row"><span style="color:#67d4f1;">B: ${simB.stats.longestStreakHours}h</span> <span class="delta-neutral">${isVi ? "Cả hai cùng thấy" : "Both visible"}</span></div>
    </div>
  `;

  document.getElementById("thSiteAName").textContent = `A: ${siteA.short_name}`;
  document.getElementById("thSiteBName").textContent = `B: ${siteB.short_name}`;

  const rows = [
    [isVi ? "Tọa độ Selenographic" : "Coordinates", `${siteA.lat.toFixed(2)}°, ${siteA.lon.toFixed(2)}°`, `${siteB.lat.toFixed(2)}°, ${siteB.lon.toFixed(2)}°`, `ΔLat: ${(siteA.lat - siteB.lat).toFixed(2)}°`],
    [isVi ? "Độ cao địa hình (LOLA DEM)" : "Terrain Elevation", `+${siteA.elevation_km.toFixed(2)} km`, `+${siteB.elevation_km.toFixed(2)} km`, fmtDelta(Number((siteA.elevation_km - siteB.elevation_km).toFixed(2)), " km")],
    [isVi ? "Độ sâu đáy hố lân cận" : "Adjacent Crater Depth", `-${siteA.crater_depth_km.toFixed(2)} km`, `-${siteB.crater_depth_km.toFixed(2)} km`, `${(siteA.crater_depth_km - siteB.crater_depth_km).toFixed(2)} km`],
    [isVi ? "Chân trời địa hình hướng Trái Đất" : "Earth Terrain Horizon", `${siteA.terrain_horizon_earth_deg}°`, `${siteB.terrain_horizon_earth_deg}°`, fmtDelta(Number((siteA.terrain_horizon_earth_deg - siteB.terrain_horizon_earth_deg).toFixed(2)), "°")],
    [isVi ? "Giờ thấy đồng thời Mặt Trời & Trái Đất" : "Simultaneous Sun & Earth Hours", `${simA.stats.overlapHours}h (${simA.stats.overlapPct}%)`, `${simB.stats.overlapHours}h (${simB.stats.overlapPct}%)`, fmtDelta(diff.deltaOverlapHours, "h")],
    [isVi ? "Giờ chiếu sáng Mặt Trời" : "Solar Illumination Hours", `${simA.stats.sunHours}h (${simA.stats.sunPct}%)`, `${simB.stats.sunHours}h (${simB.stats.sunPct}%)`, fmtDelta(diff.deltaSunHours, "h")],
    [isVi ? "Giờ liên lạc Trái Đất" : "Earth Line-of-Sight Hours", `${simA.stats.earthHours}h (${simA.stats.earthPct}%)`, `${simB.stats.earthHours}h (${simB.stats.earthPct}%)`, fmtDelta(diff.deltaEarthHours, "h")],
    [isVi ? "Góc cao Mặt Trời cực đại" : "Peak Sun Elevation", `${simA.stats.maxSunElev}°`, `${simB.stats.maxSunElev}°`, fmtDelta(diff.deltaMaxSun, "°")],
    [isVi ? "Góc cao Trái Đất cực đại" : "Peak Earth Elevation", `${simA.stats.maxEarthElev}°`, `${simB.stats.maxEarthElev}°`, fmtDelta(diff.deltaMaxEarth, "°")],
  ];

  document.getElementById("h2hCompareTbody").innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td><strong>${r[0]}</strong></td>
        <td style="font-family:monospace;">${r[1]}</td>
        <td style="font-family:monospace;">${r[2]}</td>
        <td style="font-family:monospace;">${r[3]}</td>
      </tr>`
    )
    .join("");

  drawCompareOverlayChart(simA, simB);
}

function drawCompareOverlayChart(simA, simB) {
  const canvas = document.getElementById("compareOverlayCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const pad = { top: 18, right: 20, bottom: 28, left: 44 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const minY = -8;
  const maxY = 16;
  const yScale = (v) => pad.top + plotH - ((v - minY) / (maxY - minY)) * plotH;
  const n = Math.min(simA.samples.length, simB.samples.length);
  if (n < 2) return;
  const xScale = (i) => pad.left + (i / (n - 1)) * plotW;

  ctx.font = "11px monospace";
  [-5, 0, 5, 10, 15].forEach((deg) => {
    const y = yScale(deg);
    ctx.beginPath();
    ctx.setLineDash(deg === 0 ? [4, 4] : [1, 3]);
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.strokeStyle = deg === 0 ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.12)";
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#9ca3af";
    ctx.fillText(`${deg}°`, 6, y + 4);
  });

  const drawCurve = (samples, key, color, dashed = false) => {
    ctx.beginPath();
    if (dashed) ctx.setLineDash([5, 4]);
    for (let i = 0; i < n; i++) {
      const x = xScale(i);
      const y = yScale(Math.max(minY, Math.min(maxY, samples[i][key])));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = dashed ? 1.8 : 2.3;
    ctx.stroke();
    ctx.setLineDash([]);
  };

  drawCurve(simA.samples, "sunElev", "#f0c265", false);
  drawCurve(simA.samples, "earthElev", "#67d4f1", false);
  drawCurve(simB.samples, "sunElev", "#f97316", true);
  drawCurve(simB.samples, "earthElev", "#a78bfa", true);

  ctx.fillStyle = "#9ca3af";
  [0, Math.floor(n / 2), n - 1].forEach((idx) => {
    const x = xScale(idx);
    const lbl = simA.samples[idx].timestamp.slice(5, 16).replace("T", " ");
    ctx.textAlign = idx === 0 ? "left" : idx === n - 1 ? "right" : "center";
    ctx.fillText(lbl, x, H - 8);
  });
  ctx.textAlign = "left";
}

function renderChartsView() {
  if (!currentSim || !currentSim.samples.length) return;
  drawElevationTimeChart(currentSim);
  drawPolarRadarChart(currentSim);
  drawTimelineStrip(currentSim);
}

function drawElevationTimeChart(sim) {
  const canvas = document.getElementById("elevationTimeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const pad = { top: 18, right: 16, bottom: 28, left: 42 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const minY = -8;
  const maxY = 16;
  const yScale = (v) => pad.top + plotH - ((v - minY) / (maxY - minY)) * plotH;
  const n = sim.samples.length;
  if (n < 2) return;
  const xScale = (i) => pad.left + (i / (n - 1)) * plotW;

  const stepW = plotW / n;
  sim.samples.forEach((s, i) => {
    if (s.isBothUp) {
      ctx.fillStyle = "rgba(92, 214, 156, 0.14)";
      ctx.fillRect(xScale(i) - stepW / 2, pad.top, stepW + 1, plotH);
    }
  });

  ctx.font = "11px monospace";
  [-5, 0, 5, 10, 15].forEach((deg) => {
    const y = yScale(deg);
    ctx.beginPath();
    ctx.setLineDash(deg === 0 ? [4, 4] : [1, 3]);
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.strokeStyle = deg === 0 ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.12)";
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#9ca3af";
    ctx.fillText(`${deg}°`, 6, y + 4);
  });

  const plotLine = (key, color) => {
    ctx.beginPath();
    sim.samples.forEach((s, i) => {
      const x = xScale(i);
      const y = yScale(Math.max(minY, Math.min(maxY, s[key])));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  };

  plotLine("sunElev", "#f0c265");
  plotLine("earthElev", "#67d4f1");

  ctx.fillStyle = "#9ca3af";
  [0, Math.floor(n / 2), n - 1].forEach((idx) => {
    const x = xScale(idx);
    const lbl = sim.samples[idx].timestamp.slice(5, 16).replace("T", " ");
    ctx.textAlign = idx === 0 ? "left" : idx === n - 1 ? "right" : "center";
    ctx.fillText(lbl, x, H - 8);
  });
  ctx.textAlign = "left";
}

function drawPolarRadarChart(sim) {
  const canvas = document.getElementById("polarRadarCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2;
  const cy = H / 2;
  const maxR = Math.min(W, H) * 0.4;

  [1, 0.66, 0.33].forEach((frac, i) => {
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
    ctx.strokeStyle = i === 0 ? "rgba(217, 185, 140, 0.5)" : "rgba(255,255,255,0.14)";
    ctx.lineWidth = i === 0 ? 1.5 : 1;
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.moveTo(cx - maxR, cy);
  ctx.lineTo(cx + maxR, cy);
  ctx.moveTo(cx, cy - maxR);
  ctx.lineTo(cx, cy + maxR);
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.stroke();

  ctx.font = "bold 11px monospace";
  ctx.fillStyle = "#9ca3af";
  ctx.textAlign = "center";
  ctx.fillText("N (0°)", cx, cy - maxR - 6);
  ctx.fillText("S (180°)", cx, cy + maxR + 14);
  ctx.fillText("E", cx + maxR + 10, cy + 4);
  ctx.fillText("W", cx - maxR - 12, cy + 4);
  ctx.textAlign = "left";

  const elevToR = (el) => {
    const clamped = Math.max(-5, Math.min(25, el));
    return maxR * (1 - (clamped + 5) / 30);
  };

  const plotTrack = (azKey, elKey, color) => {
    ctx.beginPath();
    sim.samples.forEach((s, i) => {
      const r = elevToR(s[elKey]);
      const rad = ((s[azKey] - 90) * Math.PI) / 180;
      const x = cx + Math.cos(rad) * r;
      const y = cy + Math.sin(rad) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  };

  plotTrack("sunAz", "sunElev", "#f0c265");
  plotTrack("earthAz", "earthElev", "#67d4f1");
}

function drawTimelineStrip(sim) {
  const canvas = document.getElementById("timelineStripCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const n = sim.samples.length;
  if (!n) return;
  const barW = W / n;

  sim.samples.forEach((s, i) => {
    let color = "#334155";
    if (s.isBothUp) color = "#5cd69c";
    else if (s.isSunUp) color = "#f0c265";
    else if (s.isEarthUp) color = "#67d4f1";
    ctx.fillStyle = color;
    ctx.fillRect(i * barW, 8, barW + 0.8, 38);
  });

  ctx.font = "11px monospace";
  ctx.fillStyle = "#9ca3af";
  ctx.fillText(sim.samples[0].timestamp.slice(0, 16) + " UTC", 4, 62);
  ctx.textAlign = "right";
  ctx.fillText(sim.samples[n - 1].timestamp.slice(0, 16) + " UTC", W - 4, 62);
  ctx.textAlign = "left";
}

function renderHorizonView() {
  if (!currentSim || !currentSim.samples.length) return;
  const sample = currentSim.samples[scrubIndex] || currentSim.samples[0];
  const site = currentSim.site;
  const useTerrainMask = document.getElementById("terrainMaskCheck").checked;
  const isVi = currentLang === "vi";

  const tsFormatted = sample.timestamp.slice(0, 16).replace("T", " ") + " UTC";
  document.getElementById("horizonSubMeta").textContent = `${site.short_name} · ${tsFormatted}`;
  document.getElementById("timeScrubValue").textContent = sample.timestamp.slice(11, 16) + " UTC";

  const fmtComma = (n) => n.toFixed(1).replace(".", ",");
  const sunState = sample.isSunUp
    ? isVi
      ? "Mặt Trời · Nhìn thấy"
      : "Sun · Visible"
    : isVi
    ? "Mặt Trời · Bị che khuất"
    : "Sun · Occluded";
  const earthState = sample.isEarthUp
    ? isVi
      ? "Trái Đất · Nhìn thấy"
      : "Earth · Visible"
    : isVi
    ? "Trái Đất · Bị che khuất"
    : "Earth · Occluded";

  document.getElementById("sunReadoutBlock").innerHTML = `
    <h4 class="${sample.isSunUp ? "status-visible" : "status-occluded"}">${sunState}</h4>
    <p>${
      isVi
        ? `Phương vị ${fmtComma(sample.sunAz)}° · Độ cao tâm ${fmtComma(sample.sunElev)}°<br/>Chân trời địa hình ${fmtComma(sample.sunTerrainElev)}°`
        : `Azimuth ${sample.sunAz.toFixed(1)}° · Center elev ${sample.sunElev.toFixed(1)}°<br/>Terrain horizon ${sample.sunTerrainElev.toFixed(1)}°`
    }</p>
  `;

  document.getElementById("earthReadoutBlock").innerHTML = `
    <h4 class="${sample.isEarthUp ? "status-visible" : "status-occluded"}">${earthState}</h4>
    <p>${
      isVi
        ? `Phương vị ${fmtComma(sample.earthAz)}° · Độ cao tâm ${fmtComma(sample.earthElev)}°<br/>Chân trời địa hình ${fmtComma(sample.earthTerrainElev)}°`
        : `Azimuth ${sample.earthAz.toFixed(1)}° · Center elev ${sample.earthElev.toFixed(1)}°<br/>Terrain horizon ${sample.earthTerrainElev.toFixed(1)}°`
    }</p>
  `;

  drawHorizonTerrainCanvas(site, sample, useTerrainMask);
}

function drawHorizonTerrainCanvas(site, activeSample, useTerrainMask) {
  const canvas = document.getElementById("horizonTerrainCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isVi = currentLang === "vi";
  const pad = { top: 20, right: 18, bottom: 32, left: 42 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const minElev = -7;
  const maxElev = 22;
  const yScale = (e) => pad.top + plotH - ((e - minElev) / (maxElev - minElev)) * plotH;

  let centerAz = 0;
  let spanDeg = 360;
  if (horizonMode === "sun") {
    centerAz = activeSample.sunAz;
    spanDeg = 150;
  } else if (horizonMode === "earth") {
    centerAz = activeSample.earthAz;
    spanDeg = 150;
  }

  const azToX = (az) => {
    if (spanDeg === 360) {
      return pad.left + (LunarLogic.norm360(az) / 360) * plotW;
    }
    let diff = LunarLogic.norm360(az - centerAz + 180) - 180;
    return pad.left + ((diff + spanDeg / 2) / spanDeg) * plotW;
  };

  ctx.font = "11px Inter, sans-serif";
  [20, 10, 0, -5].forEach((deg) => {
    const y = yScale(deg);
    ctx.beginPath();
    ctx.setLineDash(deg === 0 ? [3, 3] : [1, 3]);
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.strokeStyle = deg === 0 ? "rgba(255, 255, 255, 0.42)" : "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = deg === 0 ? 1.2 : 1;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#9ca3af";
    ctx.fillText(`${deg}°`, 8, y + 4);
  });

  const steps = 180;
  const terrainPoints = [];
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const az =
      spanDeg === 360
        ? frac * 360
        : LunarLogic.norm360(centerAz - spanDeg / 2 + frac * spanDeg);
    const tElev = LunarLogic.getTerrainHorizonAtAzimuth(site, az, useTerrainMask);
    const x = pad.left + frac * plotW;
    const y = yScale(Math.max(minElev, Math.min(maxElev, tElev)));
    terrainPoints.push({ x, y, az, tElev });
  }

  ctx.beginPath();
  ctx.moveTo(terrainPoints[0].x, pad.top + plotH);
  terrainPoints.forEach((pt) => ctx.lineTo(pt.x, pt.y));
  ctx.lineTo(terrainPoints[terrainPoints.length - 1].x, pad.top + plotH);
  ctx.closePath();
  ctx.fillStyle = "rgba(116, 98, 77, 0.56)";
  ctx.fill();

  ctx.beginPath();
  terrainPoints.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.strokeStyle = "#d9b98c";
  ctx.lineWidth = 2;
  ctx.stroke();

  currentSim.samples.forEach((s) => {
    if (horizonMode === "sun" || horizonMode === "both") {
      const x = azToX(s.sunAz);
      if (x >= pad.left && x <= W - pad.right) {
        const y = yScale(Math.max(minElev, Math.min(maxElev, s.sunElev)));
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = s.isSunUp ? "rgba(240, 194, 101, 0.5)" : "rgba(240, 194, 101, 0.18)";
        ctx.fill();
      }
    }
    if (horizonMode === "earth" || horizonMode === "both") {
      const x = azToX(s.earthAz);
      if (x >= pad.left && x <= W - pad.right) {
        const y = yScale(Math.max(minElev, Math.min(maxElev, s.earthElev)));
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = s.isEarthUp ? "rgba(103, 212, 241, 0.55)" : "rgba(103, 212, 241, 0.18)";
        ctx.fill();
      }
    }
  });

  const drawBodyDisc = (az, elev, isUp, label, color) => {
    const x = azToX(az);
    if (x < pad.left || x > W - pad.right) return;
    const y = yScale(Math.max(minElev, Math.min(maxElev, elev)));

    if (isUp) {
      const glow = ctx.createRadialGradient(x, y, 2, x, y, 16);
      glow.addColorStop(0, color);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = isUp ? color : "rgba(20, 24, 32, 0.85)";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = "600 11px Inter, sans-serif";
    ctx.fillStyle = isUp ? "#f4f1ea" : "#d9b98c";
    ctx.textAlign = "center";
    ctx.fillText(label, x, y - 10);
    ctx.textAlign = "left";
  };

  if (horizonMode === "sun" || horizonMode === "both") {
    drawBodyDisc(activeSample.sunAz, activeSample.sunElev, activeSample.isSunUp, isVi ? "Mặt Trời" : "Sun", "#f0c265");
  }
  if (horizonMode === "earth" || horizonMode === "both") {
    drawBodyDisc(activeSample.earthAz, activeSample.earthElev, activeSample.isEarthUp, isVi ? "Trái Đất" : "Earth", "#67d4f1");
  }

  ctx.font = "11px Inter, sans-serif";
  ctx.fillStyle = "#9ca3af";
  const labelFracs = spanDeg === 360 ? [0.1, 0.5, 0.9] : [0.12, 0.5, 0.88];
  labelFracs.forEach((f) => {
    const az =
      spanDeg === 360
        ? f * 360
        : LunarLogic.norm360(centerAz - spanDeg / 2 + f * spanDeg);
    const cardinal = LunarLogic.getCardinalLabel(az, currentLang);
    const azText = isVi ? `${az.toFixed(1).replace(".", ",")}°` : `${az.toFixed(1)}°`;
    const fullLbl = `${cardinal} · ${azText}`;
    const x = pad.left + f * plotW;
    ctx.textAlign = "center";
    ctx.fillText(fullLbl, x, H - 9);
  });
  ctx.textAlign = "left";
}

function renderRankingTable(ranked) {
  const tbody = document.getElementById("rankingTbody");
  tbody.innerHTML = "";
  ranked.forEach((item, idx) => {
    const s = item.site;
    const st = item.stats;
    const tr = document.createElement("tr");
    if (s.id === selectedSiteId) {
      tr.style.background = "rgba(240, 194, 101, 0.12)";
    }
    tr.innerHTML = `
      <td><strong>#${idx + 1}</strong></td>
      <td><strong>${s.name}</strong></td>
      <td style="font-family:monospace;">${s.lat.toFixed(2)}°, ${s.lon.toFixed(2)}°</td>
      <td style="font-family:monospace;">+${s.elevation_km.toFixed(1)} / -${s.crater_depth_km.toFixed(1)} km</td>
      <td style="font-family:monospace;">
        <span class="mini-bar-bg"><span class="mini-bar-fill" style="width:${st.sunPct}%; background:#f0c265;"></span></span>
        ${st.sunHours}h (${st.sunPct}%)
      </td>
      <td style="font-family:monospace;">
        <span class="mini-bar-bg"><span class="mini-bar-fill" style="width:${st.earthPct}%; background:#67d4f1;"></span></span>
        ${st.earthHours}h (${st.earthPct}%)
      </td>
      <td style="font-family:monospace;">${st.longestStreakHours}h</td>
      <td><span class="badge-gold">${st.overlapHours} / ${st.totalHours}h (${st.overlapPct}%)</span></td>
    `;
    tr.addEventListener("click", () => {
      selectSite(s.id);
      switchPageView("view-horizon");
    });
    tbody.appendChild(tr);
  });
}

function updateCraterCrossSection(horizonDeg, depthKm) {
  const isVi = currentLang === "vi";
  const yZero = 115;
  const yTerrain = yZero - horizonDeg * 14;
  const yFloor = Math.min(215, yZero + depthKm * 21);

  const lblZero = isVi ? "NÉT ĐỨT 0° (MẶT PHẲNG NGANG)" : "DASHED 0° (HORIZONTAL PLANE)";
  const lblSand = isVi
    ? `ĐƯỜNG MÀU CÁT: CHÂN TRỜI ĐỊA HÌNH (${horizonDeg.toFixed(1)}°)`
    : `SAND LINE: TERRAIN HORIZON (${horizonDeg.toFixed(1)}°)`;
  const lblDepth = isVi ? `ĐỘ SÂU ĐÁY HỐ: -${depthKm.toFixed(1)} km` : `CRATER DEPTH: -${depthKm.toFixed(1)} km`;

  document.getElementById("craterCrossSectionBox").innerHTML = `
    <svg viewBox="0 0 500 235" width="100%" height="auto" style="background:#090c12; border:1px solid rgba(255,255,255,0.12); border-radius:10px;">
      <line x1="0" y1="${yZero}" x2="500" y2="${yZero}" stroke="rgba(255,255,255,0.45)" stroke-width="1.3" stroke-dasharray="4,4" />
      <text x="12" y="${yZero - 6}" fill="#9ca3af" font-family="monospace" font-size="10">${lblZero}</text>
      <path d="M 0,130 L 145,${yTerrain} L 235,${yFloor} L 365,${yFloor} L 440,${yZero + 8} L 500,135 L 500,235 L 0,235 Z" fill="rgba(116, 98, 77, 0.55)" stroke="#d9b98c" stroke-width="2" />
      <line x1="145" y1="${yTerrain}" x2="490" y2="${yTerrain}" stroke="#d9b98c" stroke-width="1.2" stroke-dasharray="3,3" />
      <text x="245" y="${yTerrain - 6}" fill="#d9b98c" font-family="monospace" font-size="10" font-weight="bold">${lblSand}</text>
      <line x1="295" y1="${yZero}" x2="295" y2="${yFloor}" stroke="#67d4f1" stroke-width="1.4" />
      <text x="303" y="${(yZero + yFloor) / 2 + 4}" fill="#67d4f1" font-family="monospace" font-size="10" font-weight="bold">${lblDepth}</text>
      <circle cx="145" cy="${yTerrain - 4}" r="4.5" fill="#f0c265" />
    </svg>
  `;
}

function renderNasaSources() {
  const box = document.getElementById("nasaSourcesBox");
  box.innerHTML = sitesData.metadata.sources
    .map((src) => {
      const title = currentLang === "vi" ? src.title_vi : src.title_en;
      const desc = currentLang === "vi" ? src.desc_vi : src.desc_en;
      return `
        <div class="source-item">
          <div>
            <div style="font-family:monospace; font-size:0.72rem; color:#f0c265; margin-bottom:0.25rem;">${src.code}</div>
            <h4>${title}</h4>
            <p style="margin-top:0.35rem;">${desc}</p>
          </div>
          <a href="${src.url}" target="_blank" rel="noopener noreferrer">${currentLang === "vi" ? "Mở cổng dữ liệu NASA ↗" : "Open NASA Data Portal ↗"}</a>
        </div>
      `;
    })
    .join("");
}

function drawLunarGlobe() {
  const canvas = document.getElementById("lunarGlobeCanvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const R = W * 0.485;

  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  const baseGrad = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
  baseGrad.addColorStop(0, "#d8d3c8");
  baseGrad.addColorStop(0.65, "#b3ada1");
  baseGrad.addColorStop(1, "#7b766c");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, W, H);

  const shiftX = Math.sin((globeRotLon * Math.PI) / 180) * R * 0.35;
  const shiftY = Math.sin((globeRotLat * Math.PI) / 180) * R * 0.25;

  const maria = [
    { x: -0.25, y: -0.22, rx: 0.34, ry: 0.28, a: 0.28 },
    { x: 0.14, y: -0.18, rx: 0.24, ry: 0.20, a: 0.26 },
    { x: 0.32, y: -0.05, rx: 0.18, ry: 0.16, a: 0.24 },
    { x: -0.10, y: 0.12, rx: 0.26, ry: 0.19, a: 0.20 },
    { x: 0.05, y: 0.48, rx: 0.32, ry: 0.18, a: 0.18 },
  ];

  maria.forEach((m) => {
    const mx = cx + m.x * R + shiftX;
    const my = cy + m.y * R + shiftY;
    const g = ctx.createRadialGradient(mx, my, 5, mx, my, m.rx * R);
    g.addColorStop(0, `rgba(74, 70, 64, ${m.a})`);
    g.addColorStop(1, "rgba(74, 70, 64, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(mx, my, m.rx * R, m.ry * R, 0.3, 0, Math.PI * 2);
    ctx.fill();
  });

  let seed = 9187;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 160; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * R * 0.96;
    const cr = 2 + Math.pow(rand(), 2.4) * 24;
    const x = cx + Math.cos(angle) * dist + shiftX * 0.7;
    const y = cy + Math.sin(angle) * dist + shiftY * 0.7;

    ctx.beginPath();
    ctx.arc(x, y, cr, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(88, 83, 76, 0.24)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x - cr * 0.14, y - cr * 0.14, cr * 0.92, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(245, 242, 235, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  const limbGrad = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
  limbGrad.addColorStop(0, "rgba(0,0,0,0)");
  limbGrad.addColorStop(1, "rgba(5, 7, 12, 0.55)");
  ctx.fillStyle = limbGrad;
  ctx.fillRect(0, 0, W, H);

  globeSitePins = [];
  getAllAvailableSites().forEach((s) => {
    const colat = (90 - Math.abs(s.lat)) / 10;
    const lonRad = ((s.lon + globeRotLon) * Math.PI) / 180;
    const px = cx + Math.sin(lonRad) * R * (0.18 + colat * 0.38);
    const py = cy + R * (0.76 - colat * 0.16) + shiftY * 0.3;

    globeSitePins.push({ id: s.id, x: px, y: py });

    const isSelected = s.id === selectedSiteId;
    ctx.beginPath();
    ctx.arc(px, py, isSelected ? 6 : 3.8, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? "#f0c265" : "rgba(255, 255, 255, 0.85)";
    ctx.fill();

    if (isSelected) {
      ctx.beginPath();
      ctx.arc(px, py, 11, 0, Math.PI * 2);
      ctx.strokeStyle = "#f0c265";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillStyle = "#f0c265";
      ctx.fillText(s.short_name, px + 12, py + 4);
    }
  });

  ctx.restore();
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

window.addEventListener("DOMContentLoaded", initApp);