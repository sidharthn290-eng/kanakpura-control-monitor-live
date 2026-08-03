const els = {
  reloadBtn: document.getElementById("reloadBtn"),
  sensorGrid: document.getElementById("sensorGrid"),
  sensorExpandBtn: document.getElementById("sensorExpandBtn"),
  relayExpandBtn: document.getElementById("relayExpandBtn"),
  relayGrid: document.getElementById("relayGrid"),
  scheduleGrid: document.getElementById("scheduleGrid"),
  statusLog: document.getElementById("statusLog"),
  farmName: document.getElementById("farmName"),
  farmType: document.getElementById("farmType"),
  farmSize: document.getElementById("farmSize"),
  sensorCount: document.getElementById("sensorCount"),
  relayCount: document.getElementById("relayCount"),
  sensorMeta: document.getElementById("sensorMeta"),
  relayMeta: document.getElementById("relayMeta"),
  scheduleMeta: document.getElementById("scheduleMeta"),
  sourceType: document.getElementById("sourceType"),
  topFarmLink: document.getElementById("topFarmLink"),
  locationSelect: document.getElementById("locationSelect"),
  locationName: document.getElementById("locationName"),
  locationCoords: document.getElementById("locationCoords"),
  contextMeta: document.getElementById("contextMeta"),
  contextSubline: document.getElementById("contextSubline"),
  parameterScope: document.getElementById("parameterScope"),
  assumptionNote: document.getElementById("assumptionNote"),
  kpiVoltage: document.getElementById("kpiVoltage"),
  kpiCurrent: document.getElementById("kpiCurrent"),
  kpiGroundWater: document.getElementById("kpiGroundWater"),
  kpiSoilMoisture: document.getElementById("kpiSoilMoisture"),
  kpiTemperature: document.getElementById("kpiTemperature"),
  kpiWaterUsage: document.getElementById("kpiWaterUsage"),
  kpiRainfallActual: document.getElementById("kpiRainfallActual"),
  kpiRainfallForecast: document.getElementById("kpiRainfallForecast"),
  ndviMap: document.getElementById("ndviMap"),
  lidarMap: document.getElementById("lidarMap"),
  viLayerToggleBtn: document.getElementById("viLayerToggleBtn"),
  viLayerState: document.getElementById("viLayerState"),
  lidarFocus: document.getElementById("lidarFocus"),
  soilReportSummary: document.getElementById("soilReportSummary"),
  soilReportDate: document.getElementById("soilReportDate"),
  soilReportLab: document.getElementById("soilReportLab"),
  soilDownloadBtn: document.getElementById("soilDownloadBtn"),
  graphModal: document.getElementById("graphModal"),
  graphTitle: document.getElementById("graphTitle"),
  graphCanvas: document.getElementById("graphCanvas"),
  graphCloseBtn: document.getElementById("graphCloseBtn"),
  graphMeta: document.getElementById("graphMeta"),
  graphStats: document.getElementById("graphStats"),
  graphDownloadBtn: document.getElementById("graphDownloadBtn"),
  graphAnalysisBtn: document.getElementById("graphAnalysisBtn"),
  graphCarbonAuditBtn: document.getElementById("graphCarbonAuditBtn"),
  scheduleForm: document.getElementById("scheduleForm"),
  scheduleDrawer: document.getElementById("scheduleDrawer"),
  scheduleDrawerBackdrop: document.getElementById("scheduleDrawerBackdrop"),
  scheduleDrawerCloseBtn: document.getElementById("scheduleDrawerCloseBtn"),
  scheduleFormTitle: document.getElementById("scheduleFormTitle"),
  scheduleEditId: document.getElementById("scheduleEditId"),
  scheduleNameInput: document.getElementById("scheduleNameInput"),
  scheduleTypeInput: document.getElementById("scheduleTypeInput"),
  scheduleZoneInput: document.getElementById("scheduleZoneInput"),
  scheduleStartInput: document.getElementById("scheduleStartInput"),
  scheduleDurationInput: document.getElementById("scheduleDurationInput"),
  triggerParameterInput: document.getElementById("triggerParameterInput"),
  triggerOperatorInput: document.getElementById("triggerOperatorInput"),
  triggerValueInput: document.getElementById("triggerValueInput"),
  saveScheduleBtn: document.getElementById("saveScheduleBtn"),
  cancelScheduleBtn: document.getElementById("cancelScheduleBtn"),
  newScheduleBtn: document.getElementById("newScheduleBtn"),
  zoneGrid: document.getElementById("zoneGrid"),
  zoneMeta: document.getElementById("zoneMeta"),
  zoneDrawer: document.getElementById("zoneDrawer"),
  zoneDrawerBackdrop: document.getElementById("zoneDrawerBackdrop"),
  zoneDrawerCloseBtn: document.getElementById("zoneDrawerCloseBtn"),
  zoneForm: document.getElementById("zoneForm"),
  zoneFormTitle: document.getElementById("zoneFormTitle"),
  zoneEditId: document.getElementById("zoneEditId"),
  zoneNameInput: document.getElementById("zoneNameInput"),
  zoneCropInput: document.getElementById("zoneCropInput"),
  zoneSownInput: document.getElementById("zoneSownInput"),
  zoneHarvestInput: document.getElementById("zoneHarvestInput"),
  zoneGerminationInput: document.getElementById("zoneGerminationInput"),
  zoneVegetativeStateInput: document.getElementById("zoneVegetativeStateInput"),
  zoneNutrientsInput: document.getElementById("zoneNutrientsInput"),
  zoneVegetativeDateInput: document.getElementById("zoneVegetativeDateInput"),
  zoneYieldDateInput: document.getElementById("zoneYieldDateInput"),
  saveZoneBtn: document.getElementById("saveZoneBtn"),
  cancelZoneBtn: document.getElementById("cancelZoneBtn"),
  newZoneBtn: document.getElementById("newZoneBtn"),
  zoneDetailModal: document.getElementById("zoneDetailModal"),
  zoneDetailTitle: document.getElementById("zoneDetailTitle"),
  zoneDetailCrop: document.getElementById("zoneDetailCrop"),
  zoneDetailMode: document.getElementById("zoneDetailMode"),
  zoneDetailPesticide: document.getElementById("zoneDetailPesticide"),
  zoneDetailManagement: document.getElementById("zoneDetailManagement"),
  zoneDetailOffset: document.getElementById("zoneDetailOffset"),
  zoneDetailAuditDate: document.getElementById("zoneDetailAuditDate"),
  zoneDetailReview: document.getElementById("zoneDetailReview"),
  zoneDetailPractices: document.getElementById("zoneDetailPractices"),
  zoneDetailActivities: document.getElementById("zoneDetailActivities"),
  zoneDetailCloseBtn: document.getElementById("zoneDetailCloseBtn"),
};

const DEMO_FARM = {
  name: "Kanakpura",
  type: "Production Farm",
  size: { value: 2, unit: "acres" },
};

const LIVE_READING_PROFILE_MAP = {
  soil_ph: "soilPh",
  soil_ec_1_2_extract: "ec",
  nitrate_n_soil: "nitrate",
  ammonium_n_soil: "ammonium",
  soil_organic_carbon: "soilOrganicCarbon",
  volumetric_soil_moisture: "soilMoisture",
  air_temperature_hourly: "temp",
  water_temperature: "waterTemperature",
  leaf_temperature: "leafTemperature",
  soil_temperature: "soilTemperature",
  ambient_co2_concentration: "co2",
  soil_co2_gas: "soilCo2Gas",
  turbidity_water: "turbidity",
  dissolved_oxygen_water: "dissolvedOxygen",
  orp_water: "orp",
  water_calcium: "calcium",
  water_sodium: "sodium",
  water_potassium: "potassium",
  water_magnesium: "waterMagnesium",
  exchangeable_magnesium: "soilMagnesium",
  water_chloride: "chloride",
  water_fluoride: "fluoride",
  irrigation_flow_rate: "flow",
  irrigation_pressure: "irrigationPressure",
  groundwater_depth: "waterTable",
  relative_humidity: "humidity",
  wind_speed: "wind",
  solar_radiation_global: "radiation",
  par: "par",
  ambient_ozone_concentration: "ozone",
  pm2_5: "pm25",
  pm10: "pm10",
  ammonia_ambient: "ammonia",
  sulfur_dioxide_ambient: "so2",
  nitrogen_dioxide_ambient: "no2",
  water_usage_per_day: "waterUsage",
};

const MAX_LOG_ITEMS = 50;
const SENSOR_PRIORITY_LIMIT = 26;
const RELAY_PRIORITY_LIMIT = 4;
const CATEGORY_COLORS = {
  soil_chemistry: "#8D6E63",
  soil_physical: "#43A047",
  soil_biology: "#2E7D32",
  water_quality: "#1E88E5",
  irrigation: "#00ACC1",
  groundwater: "#00838F",
  terrain: "#6D4C41",
  weather: "#5C6BC0",
  air_quality: "#546E7A",
  thermal: "#EF6C00",
  other: "#7E57C2",
};

const CLIENT_PARAMETER_REQUESTED = [
  "Water pH",
  "Water EC",
  "Soil Nitrogen",
  "Soil Phosphorus",
  "Soil Potassium",
  "Soil Magnesium",
  "Water Magnesium",
  "Soil Organic Carbon",
  "Soil CO2 gas",
  "Soil Moisture",
  "Soil Moisture 1",
  "Soil Moisture 2",
  "Soil Moisture 3",
  "Leaf Wetness",
  "Leaf Temperature",
  "Water Temperature",
  "Soil Temperature",
  "Wind direction",
  "Rainfall",
  "3-Phase Voltage",
  "3-Phase Current",
  "VPD",
  "Groundwater Depth",
  "Temperature",
  "Humidity",
  "CO2",
  "Radiation",
  "PAR",
  "Pressure",
  "Irrigation flow rate",
  "Energy consumption",
  "Water usage per day",
];

const PHRASE_KEY_CHOICES = {
  ph: ["soil_ph", "irrigation_water_ph", "water_ph"],
  waterph: ["water_ph", "irrigation_water_ph", "soil_ph"],
  electricalconductivity: [
    "soil_ec_1_2_extract",
    "irrigation_water_ec",
    "drainage_water_ec",
    "groundwater_ec",
    "saturation_extract_ec",
    "water_ec",
  ],
  waterec: ["water_ec", "irrigation_water_ec", "soil_ec_1_2_extract"],
  nitrate: ["nitrate_n_soil", "water_nitrate", "groundwater_nitrate"],
  ammonium: ["ammonium_n_soil", "water_ammonium"],
  penetrationresistance: ["penetration_resistance"],
  soilmoisture: ["volumetric_soil_moisture", "soil_moisture_irrigation_trigger_depth"],
  soilmoisture1: ["soil_moisture_1"],
  soilmoisture2: ["soil_moisture_2"],
  soilmoisture3: ["soil_moisture_3"],
  leafwetness: ["leaf_wetness_duration"],
  leaftemperature: ["leaf_temperature"],
  temperature: [
    "air_temperature_hourly",
    "water_temperature",
    "leaf_temperature",
    "soil_temperature",
    "soil_temperature_5cm",
    "soil_temperature_15cm",
    "soil_temperature_30cm",
    "soil_surface_temperature_thermal",
  ],
  watertemperature: ["water_temperature", "air_temperature_hourly"],
  soiltemperature: ["soil_temperature", "soil_temperature_5cm", "soil_temperature_15cm", "soil_temperature_30cm"],
  soilnitrogen: ["total_nitrogen_soil", "available_nitrogen"],
  soilphosphorus: ["available_phosphorus"],
  soilpotassium: ["exchangeable_potassium"],
  soilmagnesium: ["soil_magnesium", "exchangeable_magnesium"],
  watermagnesium: ["water_magnesium"],
  soilorganiccarbon: ["soil_organic_carbon"],
  soilco2gas: ["soil_co2_gas", "soil_respiration"],
  co2: ["ambient_co2_concentration", "soil_respiration"],
  turbidity: ["turbidity_water"],
  dissolvedoxygen: ["dissolved_oxygen_water"],
  orp: ["orp_water"],
  calcium: ["water_calcium", "exchangeable_calcium"],
  sodium: ["water_sodium", "exchangeable_sodium"],
  potassium: ["water_potassium", "exchangeable_potassium"],
  chloride: ["water_chloride", "chloride_soil"],
  fluoride: ["water_fluoride"],
  irrigationflowrate: ["irrigation_flow_rate"],
  pressure: ["irrigation_pressure", "atmospheric_pressure"],
  watertabledepth: ["groundwater_depth"],
  humidity: ["relative_humidity"],
  vpd: ["vapor_pressure_deficit"],
  wind: ["wind_speed", "wind_direction"],
  winddirection: ["wind_direction"],
  radiation: ["solar_radiation_global", "uv_radiation"],
  par: ["par"],
  ozone: ["ambient_ozone_concentration"],
  particulatematter: ["pm2_5", "pm10"],
  ammonia: ["ammonia_ambient"],
  sulfurdioxide: ["sulfur_dioxide_ambient"],
  nitrogendioxide: ["nitrogen_dioxide_ambient"],
  rainfall: ["rainfall_daily", "rainfall_intensity", "rainfall_event_duration"],
  waterusageperday: ["water_usage_per_day"],
};

const UNIT_HINTS = {
  chlorine: "mg/L",
  chlorinedioxide: "mg/L",
  energyconsumption: "kWh/day",
  refractiveindex: "nD",
  methane: "ppm",
  carbonmonoxide: "ppm",
  sulfide: "mg/L",
  voc: "ppb",
  watertemperature: "°C",
  waterph: "pH",
  waterec: "dS/m",
  leaftemperature: "°C",
  soiltemperature: "°C",
  soilnitrogen: "%",
  soilphosphorus: "mg/kg",
  soilpotassium: "cmol(+)/kg",
  soilmagnesium: "cmol(+)/kg",
  watermagnesium: "mg/L",
  soilorganiccarbon: "%",
  soilco2gas: "ppm",
  leafwetness: "h",
  waterusageperday: "L/day",
};

const CATEGORY_HINTS = {
  chlorine: "water_quality",
  chlorinedioxide: "water_quality",
  energyconsumption: "irrigation",
  refractiveindex: "water_quality",
  methane: "air_quality",
  carbonmonoxide: "air_quality",
  sulfide: "water_quality",
  voc: "air_quality",
  watertemperature: "water_quality",
  waterph: "water_quality",
  waterec: "water_quality",
  soilnitrogen: "soil_chemistry",
  soilphosphorus: "soil_chemistry",
  soilpotassium: "soil_chemistry",
  soilmagnesium: "soil_chemistry",
  watermagnesium: "water_quality",
  soilorganiccarbon: "soil_chemistry",
  soilco2gas: "soil_biology",
  leafwetness: "weather",
  leaftemperature: "thermal",
  rainfall: "weather",
  waterusageperday: "irrigation",
};

const LOCATION_PRESETS = [
  {
    id: "kanakpura",
    name: "Kanakpura",
    lat: 12.89,
    lon: 77.54,
    climate: "sub-humid tropical plateau",
    profile: {
      soilPh: 6.7,
      waterPh: 7.2,
      ec: 1.35,
      nitrate: 14.8,
      ammonium: 3.4,
      temp: 28.9,
      humidity: 69,
      wind: 3.6,
      pressure: 1008.9,
      voltageR: 414,
      voltageY: 416,
      voltageB: 412,
      currentR: 18.6,
      currentY: 17.9,
      currentB: 18.2,
      leafTemperature: 27.6,
      soilTemperature: 26.8,
      soilMoisture: 34.5,
      soilMagnesium: 1.9,
      waterMagnesium: 41,
      soilOrganicCarbon: 2.4,
      soilCo2Gas: 645,
      turbidity: 3.4,
      dissolvedOxygen: 6.4,
      orp: 318,
      calcium: 41,
      sodium: 34,
      potassium: 11,
      chloride: 52,
      fluoride: 0.52,
      chlorine: 0.9,
      chlorineDioxide: 0.21,
      flow: 82,
      waterUsage: 8200,
      rainfallActual: 14.2,
      rainfallForecast: 6.8,
      irrigationPressure: 2.3,
      energy: 48,
      waterTable: 9.2,
      radiation: 592,
      par: 1120,
      co2: 522,
      ozone: 89,
      pm25: 46,
      pm10: 78,
      ammonia: 16,
      so2: 12,
      no2: 22,
      refractiveIndex: 1.334,
      methane: 2.0,
      co: 0.7,
      sulfide: 0.04,
      voc: 162,
      penetrationResistance: 1.45,
    },
    farmType: "Production Farm",
    farmSize: 2.0,
  },
  {
    id: "nashik",
    name: "Nashik Valley Block",
    lat: 20.01,
    lon: 73.79,
    climate: "semi-arid vineyard belt",
    profile: {
      soilPh: 7.1,
      waterPh: 7.4,
      ec: 1.6,
      nitrate: 12.2,
      ammonium: 2.9,
      temp: 30.7,
      humidity: 56,
      wind: 4.8,
      pressure: 1004.8,
      voltageR: 409,
      voltageY: 411,
      voltageB: 408,
      currentR: 21.4,
      currentY: 20.8,
      currentB: 21.1,
      leafTemperature: 29.4,
      soilTemperature: 28.7,
      soilMoisture: 27.8,
      soilMagnesium: 1.7,
      waterMagnesium: 36,
      soilOrganicCarbon: 2.1,
      soilCo2Gas: 672,
      turbidity: 4.7,
      dissolvedOxygen: 6.8,
      orp: 334,
      calcium: 52,
      sodium: 41,
      potassium: 9.8,
      chloride: 64,
      fluoride: 0.61,
      chlorine: 1.1,
      chlorineDioxide: 0.24,
      flow: 76,
      waterUsage: 7600,
      rainfallActual: 9.6,
      rainfallForecast: 4.3,
      irrigationPressure: 2.6,
      energy: 54,
      waterTable: 13.4,
      radiation: 642,
      par: 1250,
      co2: 548,
      ozone: 101,
      pm25: 53,
      pm10: 89,
      ammonia: 18,
      so2: 10,
      no2: 19,
      refractiveIndex: 1.336,
      methane: 2.3,
      co: 0.8,
      sulfide: 0.05,
      voc: 171,
      penetrationResistance: 1.78,
    },
    farmType: "Production Farm",
    farmSize: 3.4,
  },
  {
    id: "puttur",
    name: "Puttur Coastal Block",
    lat: 12.76,
    lon: 75.21,
    climate: "humid coastal monsoon",
    profile: {
      soilPh: 6.2,
      waterPh: 6.9,
      ec: 1.15,
      nitrate: 16.7,
      ammonium: 4.1,
      temp: 27.4,
      humidity: 82,
      wind: 5.4,
      pressure: 1009.8,
      voltageR: 417,
      voltageY: 413,
      voltageB: 415,
      currentR: 19.8,
      currentY: 20.2,
      currentB: 19.5,
      leafTemperature: 26.8,
      soilTemperature: 25.9,
      soilMoisture: 42.3,
      soilMagnesium: 2.0,
      waterMagnesium: 44,
      soilOrganicCarbon: 2.6,
      soilCo2Gas: 701,
      turbidity: 6.8,
      dissolvedOxygen: 5.9,
      orp: 296,
      calcium: 37,
      sodium: 48,
      potassium: 14,
      chloride: 73,
      fluoride: 0.44,
      chlorine: 0.7,
      chlorineDioxide: 0.16,
      flow: 88,
      waterUsage: 9400,
      rainfallActual: 22.4,
      rainfallForecast: 9.1,
      irrigationPressure: 2.1,
      energy: 45,
      waterTable: 6.1,
      radiation: 518,
      par: 1052,
      co2: 508,
      ozone: 77,
      pm25: 34,
      pm10: 62,
      ammonia: 13,
      so2: 8,
      no2: 15,
      refractiveIndex: 1.333,
      methane: 1.8,
      co: 0.5,
      sulfide: 0.08,
      voc: 142,
      penetrationResistance: 1.22,
    },
    farmType: "Production Farm",
    farmSize: 2.8,
  },
];

const DEMO_MONGO_READINGS = [
  { type: "soil_ph", type_name: "pH", value: 6.82, unit: "pH" },
  { type: "soil_ec_1_2_extract", type_name: "Electrical Conductivity", value: 1.93, unit: "dS/m" },
  { type: "nitrate_n_soil", type_name: "Nitrate", value: 14.3, unit: "mg/kg" },
  { type: "ammonium_n_soil", type_name: "Ammonium", value: 3.2, unit: "mg/kg" },
  { type: "penetration_resistance", type_name: "Penetration resistance", value: 1.51, unit: "MPa" },
  { type: "volumetric_soil_moisture", type_name: "Soil Moisture", value: 39.6, unit: "%" },
  { type: "air_temperature_hourly", type_name: "Temperature", value: 31.4, unit: "°C" },
  { type: "ambient_co2_concentration", type_name: "CO2", value: 521.8, unit: "ppm" },
  { type: "turbidity_water", type_name: "Turbidity", value: 3.9, unit: "NTU" },
  { type: "dissolved_oxygen_water", type_name: "Dissolved oxygen", value: 6.3, unit: "mg/L" },
  { type: "orp_water", type_name: "ORP", value: 326, unit: "mV" },
  { type: "water_calcium", type_name: "Calcium", value: 42.1, unit: "mg/L" },
  { type: "water_sodium", type_name: "Sodium", value: 33.5, unit: "mg/L" },
  { type: "water_potassium", type_name: "Potassium", value: 10.9, unit: "mg/L" },
  { type: "water_chloride", type_name: "Chloride", value: 55.2, unit: "mg/L" },
  { type: "water_fluoride", type_name: "Fluoride", value: 0.48, unit: "mg/L" },
  { type: "irrigation_flow_rate", type_name: "Irrigation flow rate", value: 84.1, unit: "L/min" },
  { type: "irrigation_pressure", type_name: "Pressure", value: 2.4, unit: "bar" },
  { type: "groundwater_depth", type_name: "Water Table Depth", value: 8.9, unit: "m" },
  { type: "relative_humidity", type_name: "Humidity", value: 67.8, unit: "%" },
  { type: "wind_speed", type_name: "Wind", value: 3.7, unit: "m/s" },
  { type: "solar_radiation_global", type_name: "Radiation", value: 583, unit: "W/m2" },
  { type: "par", type_name: "PAR", value: 1114, unit: "umol/m2/s" },
  { type: "ambient_ozone_concentration", type_name: "Ozone", value: 97.2, unit: "ppb" },
  { type: "pm2_5", type_name: "Particulate Matter", value: 47.9, unit: "ug/m3" },
  { type: "pm10", type_name: "Particulate Matter", value: 81.3, unit: "ug/m3" },
  { type: "ammonia_ambient", type_name: "Ammonia", value: 16.8, unit: "ppb" },
  { type: "sulfur_dioxide_ambient", type_name: "Sulfur dioxide", value: 11.5, unit: "ppb" },
  { type: "nitrogen_dioxide_ambient", type_name: "Nitrogen dioxide", value: 21.7, unit: "ppb" },
  { type: "water_usage_per_day", type_name: "Water usage per day", value: 8200, unit: "L/day" },
];

const DEMO_RELAYS_TEMPLATE = [
  { id: "relay-01", name: "Pump 1", device_type: "pump", node_type: "main_node", state: 1 },
  { id: "relay-02", name: "Pump 2", device_type: "pump", node_type: "main_node", state: 0 },
  { id: "relay-03", name: "Valve 1", device_type: "valve", node_type: "end_node", state: 1 },
  { id: "relay-04", name: "Valve 2", device_type: "valve", node_type: "end_node", state: 0 },
  { id: "relay-05", name: "Booster 1", device_type: "booster", node_type: "main_node", state: 1 },
];

const DEMO_SCHEDULES_TEMPLATE = [
  {
    id: "schedule-01",
    type: "Irrigation",
    name: "Morning Irrigation Block",
    zone: "Zone A",
    startTime: "06:00 AM",
    duration: 25,
    status: "Active",
    trigger: { parameter: "Soil Moisture", operator: "<", value: 30, unit: "%" },
  },
  {
    id: "schedule-02",
    type: "Fertigation",
    name: "NPK Fertigation Cycle",
    zone: "Zone B",
    startTime: "06:40 AM",
    duration: 18,
    status: "Queued",
    trigger: { parameter: "Electrical Conductivity", operator: ">=", value: 1.4, unit: "dS/m" },
  },
];

const AUDIT_DATE_LABEL = "05 Jan 2027";

const DEMO_ZONES_TEMPLATE = [
  {
    id: "zone-01",
    name: "Zone A Orchard",
    cropType: "Fruiting Trees",
    sownTime: "2026-03-02",
    harvestedTime: "2026-06-15",
    predictedGerminationTime: "2026-03-17",
    vegetativeState: "Mid vegetative",
    nutrientsAdded: "Vermi-compost + micronutrient mix",
    estimatedVegetativeDate: "2026-04-04",
    estimatedYieldDate: "2026-07-08",
  },
  {
    id: "zone-02",
    name: "Zone B Orchard",
    cropType: "Fruiting Trees",
    sownTime: "2026-03-10",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-24",
    vegetativeState: "Early vegetative",
    nutrientsAdded: "NPK 19:19:19",
    estimatedVegetativeDate: "2026-04-11",
    estimatedYieldDate: "2026-07-20",
  },
  {
    id: "zone-03",
    name: "Spice Ridge 1",
    cropType: "Spice Forest",
    sownTime: "2026-02-24",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-14",
    vegetativeState: "Canopy build-up",
    nutrientsAdded: "Biochar + compost tea",
    estimatedVegetativeDate: "2026-04-02",
    estimatedYieldDate: "2026-08-05",
  },
  {
    id: "zone-04",
    name: "Spice Ridge 2",
    cropType: "Spice Forest",
    sownTime: "2026-03-01",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-18",
    vegetativeState: "Vegetative steady",
    nutrientsAdded: "Fish amino + micronutrients",
    estimatedVegetativeDate: "2026-04-09",
    estimatedYieldDate: "2026-08-11",
  },
  {
    id: "zone-05",
    name: "Spice Patch East",
    cropType: "Spice Garden",
    sownTime: "2026-03-08",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-20",
    vegetativeState: "Leaf expansion",
    nutrientsAdded: "Neem cake + potash",
    estimatedVegetativeDate: "2026-04-14",
    estimatedYieldDate: "2026-07-29",
  },
  {
    id: "zone-06",
    name: "Spice Patch West",
    cropType: "Spice Garden",
    sownTime: "2026-03-12",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-25",
    vegetativeState: "Root establishment",
    nutrientsAdded: "Organic N blend",
    estimatedVegetativeDate: "2026-04-18",
    estimatedYieldDate: "2026-08-03",
  },
  {
    id: "zone-07",
    name: "Veg Block 1",
    cropType: "Vegetable Garden",
    sownTime: "2026-03-18",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-23",
    vegetativeState: "Rapid vegetative",
    nutrientsAdded: "Calcium nitrate + humic acid",
    estimatedVegetativeDate: "2026-04-01",
    estimatedYieldDate: "2026-06-29",
  },
  {
    id: "zone-08",
    name: "Rice Bed",
    cropType: "Rice",
    sownTime: "2026-02-28",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-10",
    vegetativeState: "Tillering phase",
    nutrientsAdded: "DAP + urea split",
    estimatedVegetativeDate: "2026-03-26",
    estimatedYieldDate: "2026-07-01",
  },
  {
    id: "zone-09",
    name: "Greens South",
    cropType: "Greens",
    sownTime: "2026-03-22",
    harvestedTime: "",
    predictedGerminationTime: "2026-03-27",
    vegetativeState: "Tender leaf growth",
    nutrientsAdded: "Seaweed extract + compost tea",
    estimatedVegetativeDate: "2026-04-05",
    estimatedYieldDate: "2026-06-08",
  },
  {
    id: "zone-10",
    name: "Greens North",
    cropType: "Greens",
    sownTime: "2026-03-20",
    harvestedTime: "2026-06-02",
    predictedGerminationTime: "2026-03-26",
    vegetativeState: "Late vegetative",
    nutrientsAdded: "Biofert + foliar spray",
    estimatedVegetativeDate: "2026-04-03",
    estimatedYieldDate: "2026-06-05",
  },
];

const state = {
  sensors: [],
  relays: [],
  zones: [],
  schedules: [],
  zonesByFarm: {},
  schedulesByFarm: {},
  parameterPlan: [],
  currentLocation: LOCATION_PRESETS[0],
  graphPayload: null,
  zoneDetailPayload: null,
  showAllSensors: false,
  showAllRelays: false,
};

const mapState = {
  viMode: "ndvi",
  ndviMap: null,
  lidarMap: null,
  viLayer: null,
  viMarker: null,
  lidarMarker: null,
  lidarFieldLayer: null,
  lidarNdviLayer: null,
  lidarNeighborMarkers: [],
  lidarContours: [],
};

const catalog = Array.isArray(window.PARAMETER_CATALOG) ? window.PARAMETER_CATALOG : [];
const aliases = window.PARAMETER_ALIASES || {};
const catalogByKey = new Map(catalog.map((parameter) => [normalizeKey(parameter.key), parameter]));
const catalogByLabel = new Map(catalog.map((parameter) => [normalizeKey(parameter.label), parameter]));

function normalizeKey(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  }[c]));
}

function hash(value) {
  let h = 0;
  const s = String(value || "");
  for (let i = 0; i < s.length; i += 1) h = (h << 5) - h + s.charCodeAt(i);
  return Math.abs(h >>> 0);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function log(message, data) {
  const t = new Date().toLocaleTimeString();
  if (!els.statusLog) return;

  const item = document.createElement("article");
  item.className = "log-entry";
  item.innerHTML = `
    <div class="log-entry-head">
      <span class="log-time">${escapeHtml(t)}</span>
      <span class="log-message">${escapeHtml(message)}</span>
    </div>
    ${data ? buildLogMeta(data) : ""}
  `;
  els.statusLog.prepend(item);

  while (els.statusLog.childElementCount > MAX_LOG_ITEMS) {
    els.statusLog.removeChild(els.statusLog.lastElementChild);
  }
}

function buildLogMeta(data) {
  if (!data || typeof data !== "object") return "";
  const keys = Object.keys(data).slice(0, 8);
  if (!keys.length) return "";
  const chips = keys.map((key) => {
    const raw = data[key];
    const value = raw == null ? "--" : typeof raw === "object" ? JSON.stringify(raw) : String(raw);
    const compact = value.length > 52 ? `${value.slice(0, 49)}...` : value;
    return `<span class="log-chip"><strong>${escapeHtml(key)}:</strong> ${escapeHtml(compact)}</span>`;
  });
  return `<div class="log-meta">${chips.join("")}</div>`;
}

function findDefinition(type, typeName) {
  const typeNorm = normalizeKey(type);
  const nameNorm = normalizeKey(typeName);
  const aliasKey = aliases[typeNorm];
  if (aliasKey && catalogByKey.has(normalizeKey(aliasKey))) return catalogByKey.get(normalizeKey(aliasKey));
  if (typeNorm && catalogByKey.has(typeNorm)) return catalogByKey.get(typeNorm);
  if (nameNorm && catalogByLabel.has(nameNorm)) return catalogByLabel.get(nameNorm);

  const text = `${String(type || "")} ${String(typeName || "")}`.toLowerCase();
  if (/wind.*direction|\bwd\b/.test(text)) return catalogByKey.get(normalizeKey("wind_direction"));
  if (/wind/.test(text)) return catalogByKey.get(normalizeKey("wind_speed"));
  if (/temperature/.test(text)) return catalogByKey.get(normalizeKey("air_temperature_hourly"));
  if (/humidity/.test(text)) return catalogByKey.get(normalizeKey("relative_humidity"));
  if (/pressure/.test(text)) return catalogByKey.get(normalizeKey("atmospheric_pressure"));
  return null;
}

function inferUnit(phraseNorm, def) {
  if (def?.unit) return def.unit;
  if (UNIT_HINTS[phraseNorm]) return UNIT_HINTS[phraseNorm];
  if (phraseNorm.includes("phasevoltage") || phraseNorm.endsWith("voltage")) return "V";
  if (phraseNorm.includes("phasecurrent") || phraseNorm.endsWith("current")) return "A";
  if (phraseNorm.includes("ph")) return "pH";
  if (phraseNorm.includes("vpd")) return "kPa";
  if (phraseNorm.includes("temperature")) return "°C";
  if (phraseNorm.includes("humidity")) return "%";
  if (phraseNorm.includes("wind")) return "m/s";
  if (phraseNorm.includes("pressure")) return "bar";
  if (phraseNorm.includes("radiation")) return "W/m2";
  if (phraseNorm.includes("par")) return "umol/m2/s";
  return "index";
}

function inferCategory(phraseNorm, def) {
  if (def?.category) return def.category;
  if (CATEGORY_HINTS[phraseNorm]) return CATEGORY_HINTS[phraseNorm];
  if (phraseNorm.includes("phasevoltage") || phraseNorm.endsWith("voltage")) return "other";
  if (phraseNorm.includes("phasecurrent") || phraseNorm.endsWith("current")) return "other";
  if (/soil|penetration|moisture/.test(phraseNorm)) return "soil_physical";
  if (/chlorine|calcium|sodium|potassium|chloride|fluoride|orp|dissolvedoxygen|turbidity/.test(phraseNorm)) return "water_quality";
  if (/wind|humidity|radiation|par|temperature|pressure/.test(phraseNorm)) return "weather";
  if (/co2|ozone|particulatematter|ammonia|sulfurdioxide|nitrogendioxide|methane|carbonmonoxide|voc/.test(phraseNorm)) return "air_quality";
  if (/flow|energy|irrigation/.test(phraseNorm)) return "irrigation";
  return "other";
}

function buildClientParameterPlan() {
  const usage = new Map();
  const usedKeys = new Set();

  return CLIENT_PARAMETER_REQUESTED.map((phrase, index) => {
    const phraseNorm = normalizeKey(phrase);
    const choices = PHRASE_KEY_CHOICES[phraseNorm] || [];
    const count = usage.get(phraseNorm) || 0;
    usage.set(phraseNorm, count + 1);

    let def = null;
    if (choices.length) {
      const picked = choices[Math.min(count, choices.length - 1)];
      def = catalogByKey.get(normalizeKey(picked)) || null;
    }

    if (!def) {
      def = catalog.find((parameter) => normalizeKey(parameter.label).includes(phraseNorm)) || null;
    }

    const canonical = def?.key || phraseNorm;
    let key = canonical;
    let suffix = 2;
    while (usedKeys.has(key)) {
      key = `${canonical}_${suffix}`;
      suffix += 1;
    }
    usedKeys.add(key);

    return {
      index,
      key,
      canonicalKey: canonical,
      label: def?.label || phrase,
      phraseNorm,
      unit: inferUnit(phraseNorm, def),
      category: inferCategory(phraseNorm, def),
      color: CATEGORY_COLORS[inferCategory(phraseNorm, def)] || CATEGORY_COLORS.other,
    };
  });
}

function initLocationOptions() {
  if (!els.locationSelect) return;
  els.locationSelect.innerHTML = "";
  LOCATION_PRESETS.forEach((location) => {
    const option = document.createElement("option");
    option.value = location.id;
    option.textContent = location.name;
    els.locationSelect.appendChild(option);
  });
  els.locationSelect.value = state.currentLocation.id;
}

function getLocationById(id) {
  return LOCATION_PRESETS.find((location) => location.id === id) || LOCATION_PRESETS[0];
}

function buildLiveReadingsForLocation(location) {
  const profile = location.profile || {};
  return DEMO_MONGO_READINGS.map((reading) => {
    const profileKey = LIVE_READING_PROFILE_MAP[reading.type];
    if (!profileKey || !Number.isFinite(profile[profileKey])) return { ...reading };
    return {
      ...reading,
      value: Number(profile[profileKey]),
    };
  });
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function seedSchedulesForFarm(location) {
  const baseHourShift = hash(location.id) % 2;
  return DEMO_SCHEDULES_TEMPLATE.map((schedule, index) => {
    const copy = { ...clone(schedule) };
    copy.id = `${location.id}-${schedule.id}`;
    copy.zone = `Zone ${String.fromCharCode(65 + (index % 4))}`;
    const [time, period] = schedule.startTime.split(" ");
    const [h, m] = time.split(":").map(Number);
    const hr24 = period === "PM" ? (h % 12) + 12 : (h % 12);
    const shifted = (hr24 + baseHourShift + index) % 24;
    const suffix = shifted >= 12 ? "PM" : "AM";
    const displayHour = shifted % 12 === 0 ? 12 : shifted % 12;
    copy.startTime = `${String(displayHour).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
    copy.name = `${location.name} ${schedule.type} ${index + 1}`;
    return copy;
  });
}

function shiftDate(baseDate, days) {
  if (!baseDate) return "";
  const dt = new Date(baseDate);
  if (!Number.isFinite(dt.getTime())) return baseDate;
  dt.setDate(dt.getDate() + days);
  return dt.toISOString().slice(0, 10);
}

function seedZonesForFarm(location) {
  const dayShift = (hash(location.id) % 7) - 3;
  return DEMO_ZONES_TEMPLATE.map((zone, index) => {
    const copy = { ...clone(zone) };
    copy.id = `${location.id}-${zone.id}`;
    copy.name = `${zone.name} (${location.name.split(" ")[0]})`;
    copy.sownTime = shiftDate(zone.sownTime, dayShift + index % 2);
    copy.harvestedTime = shiftDate(zone.harvestedTime, dayShift);
    copy.predictedGerminationTime = shiftDate(zone.predictedGerminationTime, dayShift + (index % 3));
    copy.estimatedVegetativeDate = shiftDate(zone.estimatedVegetativeDate, dayShift + (index % 2));
    copy.estimatedYieldDate = shiftDate(zone.estimatedYieldDate, dayShift + (index % 4));
    return copy;
  });
}

function formatDateLabel(offsetDays = 0) {
  const dt = new Date();
  dt.setDate(dt.getDate() + offsetDays);
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function deriveSoilReport(location) {
  const profile = location.profile;
  const seed = hash(location.id);
  const labScore = clamp(78 + Math.round((profile.soilPh - 6.5) * 9) + Math.round(profile.soilMoisture / 8), 70, 96);
  const risk = profile.ec > 1.5 ? "EC Watch" : "Stable";
  return {
    summary: `${labScore.toFixed(0)} / 100 (${risk})`,
    date: formatDateLabel(-4),
    lab: "AgriLab Bengaluru",
  };
}

function buildFieldPolygon(location) {
  const lat = location.lat;
  const lon = location.lon;
  return [
    [lat + 0.0042, lon - 0.0056],
    [lat + 0.0031, lon + 0.0058],
    [lat - 0.0038, lon + 0.0044],
    [lat - 0.0043, lon - 0.0049],
  ];
}

function viLayerStyle() {
  if (mapState.viMode === "bvi") {
    return {
      color: "#0ea5e9",
      fillColor: "#38bdf8",
      fillOpacity: 0.26,
      weight: 2,
    };
  }
  return {
    color: "#16a34a",
    fillColor: "#22c55e",
    fillOpacity: 0.24,
    weight: 2,
  };
}

function contourStyle(index) {
  return {
    color: "#7c3aed",
    weight: 1.2,
    opacity: 0.62 - (index * 0.08),
    fill: false,
    dashArray: index % 2 === 0 ? "2 4" : "1 6",
  };
}

function createIntelMapsIfNeeded() {
  if (!window.L) return false;

  if (els.ndviMap && !mapState.ndviMap) {
    mapState.ndviMap = window.L.map(els.ndviMap, {
      zoomControl: false,
      attributionControl: true,
    }).setView([state.currentLocation.lat, state.currentLocation.lon], 14);
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(mapState.ndviMap);
  }

  if (els.lidarMap && !mapState.lidarMap) {
    mapState.lidarMap = window.L.map(els.lidarMap, {
      zoomControl: false,
      attributionControl: true,
    }).setView([state.currentLocation.lat, state.currentLocation.lon], 14);
    window.L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
    }).addTo(mapState.lidarMap);
  }

  return Boolean(mapState.ndviMap && mapState.lidarMap);
}

function renderIntelMaps() {
  if (!createIntelMapsIfNeeded()) return;
  const location = state.currentLocation;
  const center = [location.lat, location.lon];
  const fieldPolygon = buildFieldPolygon(location);
  const profile = location.profile;

  mapState.ndviMap.setView(center, 14);
  if (mapState.viLayer) mapState.ndviMap.removeLayer(mapState.viLayer);
  mapState.viLayer = window.L.polygon(fieldPolygon, viLayerStyle()).addTo(mapState.ndviMap);
  if (mapState.viMarker) {
    mapState.viMarker.setLatLng(center);
  } else {
    mapState.viMarker = window.L.marker(center).addTo(mapState.ndviMap);
  }
  const viLabel = mapState.viMode === "ndvi" ? "NDVI vegetation index" : "BVI biomass vigor index";
  mapState.viMarker.bindPopup(`${location.name}<br>${viLabel}`).openPopup();
  if (els.viLayerState) els.viLayerState.textContent = viLabel;
  if (els.viLayerToggleBtn) {
    els.viLayerToggleBtn.textContent = mapState.viMode === "ndvi" ? "Show BVI" : "Show NDVI";
  }

  mapState.lidarMap.setView(center, 14);
  if (mapState.lidarFieldLayer) mapState.lidarMap.removeLayer(mapState.lidarFieldLayer);
  if (mapState.lidarNdviLayer) mapState.lidarMap.removeLayer(mapState.lidarNdviLayer);
  mapState.lidarFieldLayer = window.L.polygon(fieldPolygon, {
    color: "#2563eb",
    weight: 2,
    fillColor: "#93c5fd",
    fillOpacity: 0.12,
  }).addTo(mapState.lidarMap);
  mapState.lidarNdviLayer = window.L.polygon(fieldPolygon, {
    color: "#15803d",
    weight: 1,
    fillColor: "#22c55e",
    fillOpacity: 0.18,
    dashArray: "4 4",
  }).addTo(mapState.lidarMap);

  mapState.lidarNeighborMarkers.forEach((marker) => mapState.lidarMap.removeLayer(marker));
  mapState.lidarNeighborMarkers = [];
  LOCATION_PRESETS.forEach((farm) => {
    const marker = window.L.circleMarker([farm.lat, farm.lon], {
      radius: farm.id === location.id ? 7 : 5,
      color: farm.id === location.id ? "#15803d" : "#334155",
      fillColor: farm.id === location.id ? "#22c55e" : "#94a3b8",
      fillOpacity: 0.9,
      weight: 2,
    }).addTo(mapState.lidarMap);
    marker.bindPopup(`${farm.name}<br>${farm.id === location.id ? "Selected farm" : "Nearby farm"}`);
    mapState.lidarNeighborMarkers.push(marker);
  });

  mapState.lidarContours.forEach((layer) => mapState.lidarMap.removeLayer(layer));
  mapState.lidarContours = [];
  for (let i = 0; i < 4; i += 1) {
    const contour = window.L.circle(center, {
      radius: 110 + (i * 80),
      ...contourStyle(i),
    }).addTo(mapState.lidarMap);
    mapState.lidarContours.push(contour);
  }
  if (mapState.lidarMarker) {
    mapState.lidarMarker.setLatLng(center);
  } else {
    mapState.lidarMarker = window.L.marker(center).addTo(mapState.lidarMap);
  }
  mapState.lidarMarker.bindPopup(`${location.name}<br>Terrain slope profile`);
  if (els.lidarFocus) {
    els.lidarFocus.textContent = `Slope + farm boundaries + NDVI overlay · runoff ${(profile.waterTable / 10).toFixed(2)}`;
  }

  setTimeout(() => {
    mapState.ndviMap.invalidateSize();
    mapState.lidarMap.invalidateSize();
  }, 80);
}

function toggleViLayer() {
  mapState.viMode = mapState.viMode === "ndvi" ? "bvi" : "ndvi";
  renderIntelMaps();
  log("Vegetation map layer switched", { layer: mapState.viMode.toUpperCase(), location: state.currentLocation.name });
}

function renderFieldIntelligence() {
  renderIntelMaps();
  const soil = deriveSoilReport(state.currentLocation);
  if (els.soilReportSummary) els.soilReportSummary.textContent = soil.summary;
  if (els.soilReportDate) els.soilReportDate.textContent = soil.date;
  if (els.soilReportLab) els.soilReportLab.textContent = soil.lab;
}

function downloadSoilReport() {
  const reportRows = [
    ["Farm", DEMO_FARM.name],
    ["Location", state.currentLocation.name],
    ["Date", formatDateLabel(0)],
    ["Soil pH", state.currentLocation.profile.soilPh.toFixed(2)],
    ["Soil Moisture (%)", state.currentLocation.profile.soilMoisture.toFixed(1)],
    ["EC (dS/m)", state.currentLocation.profile.ec.toFixed(2)],
    ["Nitrate (mg/kg)", state.currentLocation.profile.nitrate.toFixed(1)],
    ["Ammonium (mg/kg)", state.currentLocation.profile.ammonium.toFixed(1)],
    ["Water usage per day (L/day)", state.currentLocation.profile.waterUsage.toFixed(0)],
  ];
  const csv = `metric,value\n${reportRows.map((row) => row.map((part) => `"${String(part).replace(/"/g, '""')}"`).join(",")).join("\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${state.currentLocation.id}-soil-report.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  log("Soil report downloaded", { location: state.currentLocation.name, file: anchor.download });
}

function zoneInsightFor(zone) {
  const crop = normalizeKey(zone.cropType || zone.name);
  const name = normalizeKey(zone.name);
  const orchard = name.includes("zonea") || name.includes("zoneb");
  const spice = crop.includes("spice");
  const vegetables = crop.includes("vegetable");
  const rice = crop.includes("rice");
  const greens = crop.includes("greens");
  const organic = !orchard;
  const management = orchard
    ? "Conventional orchard management"
    : spice
      ? "Organic agroforestry block"
      : vegetables
        ? "Organic vegetable block"
        : rice
          ? "Water-smart paddy block"
          : greens
            ? "Rapid-cycle greens block"
            : "Mixed transition block";
  const pesticide = orchard ? "Not pesticide-free" : "Pesticide-free";
  const practices = orchard
    ? ["Monoculture orchard", "Drip irrigation", "Selective pest control", "Scheduled nutrition"]
    : spice
      ? ["Agroforestry layering", "Mulching", "Compost tea", "Pest scouting"]
      : vegetables
        ? ["Bed rotation", "Compost inputs", "Low-spray management", "Frequent harvest"]
        : rice
          ? ["Alternate wetting and drying", "Split nutrient dosing", "Water depth tracking", "Residue retention"]
          : greens
            ? ["Quick-cycle sowing", "Leaf moisture checks", "Compost tea", "Harvest logging"]
            : ["Mixed cropping", "Input tracking", "Manual scouting", "Water monitoring"];
  const activities = [
    "Sowing and crop establishment logged",
    "Irrigation and moisture checks recorded",
    "Nutrient application notes captured",
    "Field review aligned with carbon offset targets",
  ];
  const offsetProgress = orchard ? 5 : 50;

  return {
    management,
    pesticide,
    cropLabel: zone.cropType || "Zone",
    mode: organic ? "Organic" : "Non-organic",
    offsetProgress,
    carbonStatus: `${offsetProgress}% closer to carbon offset targets`,
    auditDate: AUDIT_DATE_LABEL,
    reviewStatus: "1 review done · 5 more to go",
    practices,
    activities,
  };
}

function openZoneDetailModal() {
  if (!els.zoneDetailModal) return;
  els.zoneDetailModal.classList.add("open");
  els.zoneDetailModal.setAttribute("aria-hidden", "false");
}

function closeZoneDetailModal() {
  if (!els.zoneDetailModal) return;
  els.zoneDetailModal.classList.remove("open");
  els.zoneDetailModal.setAttribute("aria-hidden", "true");
  state.zoneDetailPayload = null;
}

function renderZoneDetails(zone) {
  if (!zone) return;
  const insight = zoneInsightFor(zone);
  state.zoneDetailPayload = { zone, insight };

  if (els.zoneDetailTitle) els.zoneDetailTitle.textContent = zone.name;
  if (els.zoneDetailCrop) els.zoneDetailCrop.textContent = insight.cropLabel;
  if (els.zoneDetailMode) els.zoneDetailMode.textContent = insight.mode;
  if (els.zoneDetailPesticide) els.zoneDetailPesticide.textContent = insight.pesticide;
  if (els.zoneDetailManagement) els.zoneDetailManagement.textContent = insight.management;
  if (els.zoneDetailOffset) els.zoneDetailOffset.textContent = insight.carbonStatus;
  if (els.zoneDetailAuditDate) els.zoneDetailAuditDate.textContent = insight.auditDate;
  if (els.zoneDetailReview) els.zoneDetailReview.textContent = insight.reviewStatus;

  if (els.zoneDetailPractices) {
    els.zoneDetailPractices.innerHTML = insight.practices.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }
  if (els.zoneDetailActivities) {
    els.zoneDetailActivities.innerHTML = insight.activities
      .map((item) => `<span class="zone-detail-activity">${escapeHtml(item)}</span>`)
      .join("");
  }

  openZoneDetailModal();
  log("Zone details opened", { zone: zone.name, management: insight.mode, offset: insight.offsetProgress });
}

function prepareDataForCarbonAudit() {
  const payload = state.graphPayload;
  if (!payload || !payload.trendPoints?.length) return;
  const stats = computeStats(payload.trendPoints);
  const trustLevel = payload.source === "mongo" ? "L1" : "L3";
  const trustScore = trustLevel === "L1" ? 100 : 80;
  const exportPacket = {
    farm: {
      id: state.currentLocation.id,
      name: state.currentLocation.name,
    },
    parameter: {
      key: payload.canonicalKey,
      label: payload.label,
      unit: payload.unit,
    },
    trust: {
      level: trustLevel,
      score: trustScore,
      source: payload.source,
    },
    generatedAt: new Date().toISOString(),
    carbonAuditReview: "1 review done, 5 more to go",
    reportingDate: AUDIT_DATE_LABEL,
    summary: stats ? {
      samples: stats.samples,
      min: Number(stats.min.toFixed(decimalsForUnit(payload.unit))),
      max: Number(stats.max.toFixed(decimalsForUnit(payload.unit))),
      average: Number(stats.avg.toFixed(decimalsForUnit(payload.unit))),
      stdDev: Number(stats.std.toFixed(decimalsForUnit(payload.unit))),
    } : null,
    trendPoints: payload.trendPoints.map((point) => ({
      timestamp: point.timestamp,
      value: Number(point.value),
    })),
  };

  const blob = new Blob([JSON.stringify(exportPacket, null, 2)], { type: "application/json;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeName = payload.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  a.href = url;
  a.download = `${safeName}-carbon-audit.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  log("Carbon audit package prepared", {
    parameter: payload.label,
    trustLevel,
    source: payload.source,
    reportingDate: AUDIT_DATE_LABEL,
  });
}

function findCard(canonicalKey) {
  const target = normalizeKey(canonicalKey);
  return state.sensors.find((card) => normalizeKey(card.canonicalKey) === target) || null;
}

function renderPriorityContextCards() {
  const profile = state.currentLocation.profile;
  const temperatureCard = findCard("air_temperature_hourly");
  const soilCard = findCard("volumetric_soil_moisture");
  const groundwaterCard = findCard("groundwater_depth");
  const waterUsageCard = findCard("water_usage_per_day");
  const rainfallActual = profile.rainfallActual ?? 0;
  const rainfallForecast = profile.rainfallForecast ?? 0;

  const voltageText = `${profile.voltageR || 0}/${profile.voltageY || 0}/${profile.voltageB || 0} V`;
  if (els.kpiVoltage) els.kpiVoltage.textContent = voltageText;
  if (els.kpiCurrent) {
    els.kpiCurrent.textContent = `${(profile.currentR || 0).toFixed(1)}/${(profile.currentY || 0).toFixed(1)}/${(profile.currentB || 0).toFixed(1)} A`;
  }
  if (els.kpiGroundWater) {
    const value = groundwaterCard ? Number(groundwaterCard.value).toFixed(1) : profile.waterTable.toFixed(1);
    els.kpiGroundWater.textContent = `${value} m`;
  }
  if (els.kpiSoilMoisture) {
    const value = soilCard ? Number(soilCard.value).toFixed(1) : profile.soilMoisture.toFixed(1);
    els.kpiSoilMoisture.textContent = `${value} %`;
  }
  if (els.kpiTemperature) {
    const value = temperatureCard ? Number(temperatureCard.value).toFixed(1) : profile.temp.toFixed(1);
    els.kpiTemperature.textContent = `${value} °C`;
  }
  if (els.kpiWaterUsage) {
    const value = waterUsageCard ? Number(waterUsageCard.value).toFixed(0) : Number(profile.waterUsage || 0).toFixed(0);
    els.kpiWaterUsage.textContent = `${value} L/day`;
  }
  if (els.kpiRainfallActual) {
    els.kpiRainfallActual.textContent = `${Number(rainfallActual).toFixed(1)} mm`;
  }
  if (els.kpiRainfallForecast) {
    els.kpiRainfallForecast.textContent = `${Number(rainfallForecast).toFixed(1)} mm`;
  }
}

function normalizeLiveReadings(rawReadings) {
  const byCanonical = new Map();
  const now = new Date().toISOString();

  rawReadings.forEach((reading) => {
    const def = findDefinition(reading.type, reading.type_name) || {
      key: normalizeKey(reading.type || reading.type_name || reading.id),
      label: reading.type_name || reading.type || "Parameter",
      unit: reading.unit || "",
      category: "other",
    };
    const canonicalNorm = normalizeKey(def.key);
    const next = {
      id: String(reading.id || `${canonicalNorm}-${Date.now()}`),
      canonicalKey: def.key,
      type: String(reading.type || def.key),
      type_name: String(reading.type_name || def.label),
      value: Number(reading.value),
      unit: String(reading.unit || def.unit || ""),
      timestamp: String(reading.timestamp || now),
    };
    const prev = byCanonical.get(canonicalNorm);
    if (!prev || new Date(next.timestamp).getTime() >= new Date(prev.timestamp).getTime()) {
      byCanonical.set(canonicalNorm, next);
    }
  });

  return [...byCanonical.values()];
}

function deterministicBand(base, amplitude, seed, min, max) {
  const value = base + amplitude * seed;
  return clamp(value, min, max);
}

function assumedFromLocation(parameter, location, index) {
  const profile = location.profile;
  const hour = new Date().getHours();
  const dayWave = Math.sin(((hour - 14) / 24) * Math.PI * 2);
  const seed = ((hash(`${location.id}-${parameter.key}-${index}`) % 1000) / 1000) - 0.5;
  const phrase = parameter.phraseNorm;

  if (phrase.includes("phasevoltage")) {
    const base = (Number(profile.voltageR || 0) + Number(profile.voltageY || 0) + Number(profile.voltageB || 0)) / 3;
    return deterministicBand(base + dayWave * 1.8, 4.5, seed, 200, 500);
  }
  if (phrase.includes("phasecurrent")) {
    const base = (Number(profile.currentR || 0) + Number(profile.currentY || 0) + Number(profile.currentB || 0)) / 3;
    return deterministicBand(base + dayWave * 0.8, 1.1, seed, 0, 60);
  }
  if (phrase.includes("waterec") || phrase.includes("electricalconductivity")) {
    return deterministicBand(profile.ec + dayWave * 0.06, 0.28, seed, 0.2, 4.5);
  }
  if (phrase.includes("soilorganiccarbon")) return deterministicBand(profile.soilOrganicCarbon ?? 2.2, 0.28, seed, 0.1, 8);
  if (phrase.includes("soilmagnesium")) return deterministicBand(profile.soilMagnesium ?? 1.8, 0.16, seed, 0.1, 6);
  if (phrase.includes("watermagnesium")) return deterministicBand(profile.waterMagnesium ?? 38, 3.5, seed, 1, 180);
  if (phrase.includes("soilco2gas")) return deterministicBand(profile.soilCo2Gas ?? 610, 20, seed, 200, 2000);
  if (phrase.includes("vpd")) {
    const svp = 0.6108 * Math.exp((17.27 * profile.temp) / (profile.temp + 237.3));
    const vpd = svp * (1 - (profile.humidity / 100));
    return deterministicBand(vpd, 0.15, seed, 0.1, 6);
  }
  if (phrase.includes("rainfall")) {
    return deterministicBand(Number(profile.rainfallActual ?? 0) + dayWave * 1.2, 2.4, seed, 0, 120);
  }
  if (phrase.includes("leafwetness")) {
    return deterministicBand((profile.humidity * 0.32) + 4, 1.5, seed, 0, 24);
  }
  if (phrase.includes("leaftemperature")) return deterministicBand((profile.leafTemperature ?? profile.temp) - 0.6 + dayWave * 0.4, 0.9, seed, 8, 45);
  if (phrase.includes("watertemperature")) {
    return deterministicBand(profile.temp - 1.4 + dayWave * 0.6, 0.6, seed, 10, 40);
  }
  if (phrase.includes("soiltemperature")) {
    return deterministicBand(profile.temp - 2.2 + dayWave * 0.5, 0.8, seed, 8, 45);
  }
  if (phrase.includes("ph")) {
    const base = /chlorine|turbidity|dissolvedoxygen|orp|calcium|sodium|chloride|fluoride/.test(phrase)
      ? profile.waterPh
      : profile.soilPh;
    return deterministicBand(base + dayWave * 0.04, 0.14, seed, 5.2, 8.6);
  }
  if (phrase.includes("nitrate")) return deterministicBand(profile.nitrate, 4.5, seed, 0.2, 70);
  if (phrase.includes("ammonium")) return deterministicBand(profile.ammonium, 1.2, seed, 0, 20);
  if (phrase.includes("penetrationresistance")) return deterministicBand(profile.penetrationResistance, 0.35, seed, 0.2, 4);
  if (phrase.includes("soilmoisture")) {
    const moistureIndex = phrase.endsWith("1") ? -2.4 : phrase.endsWith("2") ? 0 : phrase.endsWith("3") ? 2.2 : 0.7;
    return deterministicBand(profile.soilMoisture + moistureIndex - dayWave * 1.4, 2.1, seed, 5, 65);
  }
  if (phrase === "temperature") return deterministicBand(profile.temp + dayWave * 2.2, 2.1, seed, 10, 48);
  if (phrase.includes("humidity")) return deterministicBand(profile.humidity - dayWave * 6.5, 5.2, seed, 20, 99);
  if (phrase.includes("wind")) return deterministicBand(profile.wind + Math.max(dayWave, -0.2) * 1.2, 1.6, seed, 0, 24);
  if (phrase.includes("pressure")) return deterministicBand(profile.irrigationPressure, 0.35, seed, 0.2, 10);
  if (phrase.includes("flow")) return deterministicBand(profile.flow + Math.max(dayWave, -0.3) * 5.4, 7.2, seed, 5, 280);
  if (phrase.includes("turbidity")) return deterministicBand(profile.turbidity, 1.8, seed, 0, 25);
  if (phrase.includes("dissolvedoxygen")) return deterministicBand(profile.dissolvedOxygen + dayWave * 0.2, 0.7, seed, 0.4, 14);
  if (phrase.includes("orp")) return deterministicBand(profile.orp + dayWave * 4, 16, seed, 120, 550);
  if (phrase.includes("calcium")) return deterministicBand(profile.calcium, 8, seed, 2, 220);
  if (phrase.includes("sodium")) return deterministicBand(profile.sodium, 8, seed, 2, 240);
  if (phrase.includes("potassium")) return deterministicBand(profile.potassium, 3, seed, 0.5, 90);
  if (phrase.includes("chloride")) return deterministicBand(profile.chloride, 15, seed, 1, 320);
  if (phrase.includes("fluoride")) return deterministicBand(profile.fluoride, 0.2, seed, 0.05, 2.2);
  if (phrase === "chlorine") return deterministicBand(profile.chlorine, 0.28, seed, 0.05, 4);
  if (phrase === "chlorinedioxide") return deterministicBand(profile.chlorineDioxide, 0.08, seed, 0.01, 1.2);
  if (phrase.includes("energyconsumption")) return deterministicBand(profile.energy + Math.max(dayWave, -0.2) * 3.5, 5.5, seed, 2, 250);
  if (phrase.includes("waterusageperday")) return deterministicBand(profile.waterUsage + Math.max(dayWave, -0.2) * 460, 900, seed, 800, 25000);
  if (phrase.includes("watertabledepth")) return deterministicBand(profile.waterTable, 1.8, seed, 1, 60);
  if (phrase.includes("radiation")) return deterministicBand(Math.max(0, profile.radiation + Math.max(dayWave, -0.3) * 180), 42, seed, 0, 1300);
  if (phrase.includes("par")) return deterministicBand(Math.max(0, profile.par + Math.max(dayWave, -0.3) * 260), 80, seed, 0, 2600);
  if (phrase.includes("co2")) return deterministicBand(profile.co2 + dayWave * 18, 30, seed, 280, 1200);
  if (phrase.includes("ozone")) return deterministicBand(profile.ozone + dayWave * 5.5, 9, seed, 5, 250);
  if (phrase.includes("particulatematter")) {
    return parameter.label === "Particulate Matter" && parameter.unit === "ug/m3" && parameter.key.endsWith("_2")
      ? deterministicBand(profile.pm10, 20, seed, 5, 420)
      : deterministicBand(profile.pm25, 15, seed, 3, 260);
  }
  if (phrase.includes("ammonia")) return deterministicBand(profile.ammonia, 4.5, seed, 0.1, 120);
  if (phrase.includes("sulfurdioxide")) return deterministicBand(profile.so2, 3.8, seed, 0.1, 90);
  if (phrase.includes("nitrogendioxide")) return deterministicBand(profile.no2, 5, seed, 0.1, 140);
  if (phrase.includes("refractiveindex")) return deterministicBand(profile.refractiveIndex, 0.003, seed, 1.3, 1.38);
  if (phrase.includes("methane")) return deterministicBand(profile.methane, 0.35, seed, 0.5, 15);
  if (phrase.includes("carbonmonoxide")) return deterministicBand(profile.co, 0.2, seed, 0.01, 12);
  if (phrase.includes("sulfide")) return deterministicBand(profile.sulfide, 0.03, seed, 0, 1.2);
  if (phrase.includes("voc")) return deterministicBand(profile.voc + dayWave * 8, 20, seed, 10, 1000);

  const fallback = profile.temp + seed * 4;
  return clamp(fallback, 0, 200);
}

function trendModeFor(parameter) {
  const p = parameter.phraseNorm;
  if (/temperature|humidity|wind|radiation|par|ozone|co2/.test(p)) return "diurnal";
  if (/soilmoisture|flow|energy/.test(p)) return "pulse";
  if (/nitrate|ammonium|electricalconductivity|chloride|sodium|potassium|calcium|watertabledepth/.test(p)) return "drift";
  if (/particulatematter|ammonia|sulfurdioxide|nitrogendioxide|methane|carbonmonoxide|voc/.test(p)) return "episodic";
  return "stable";
}

function createTrendSeries(card, location) {
  const points = [];
  const base = Number(card.value);
  const end = new Date(card.timestamp || new Date());
  const seed = hash(`${location.id}-${card.key}`);
  const phase = (seed % 360) * (Math.PI / 180);
  const mode = trendModeFor(card);
  const amplitude = Math.max(Math.abs(base) * 0.08, card.unit === "pH" ? 0.08 : 0.42);
  const volatility = mode === "episodic" ? 0.34 : mode === "pulse" ? 0.28 : 0.18;
  let running = base * (0.86 + ((seed % 9) * 0.01));

  const seededNoise = (idx) => {
    const raw = Math.sin((seed + idx * 37) * 12.9898) * 43758.5453;
    return (raw - Math.floor(raw)) - 0.5;
  };

  for (let i = 0; i < 24; i += 1) {
    const ts = new Date(end.getTime() - (23 - i) * 60 * 60 * 1000);
    const hour = ts.getHours();
    const dayWave = Math.sin(((hour - 14) / 24) * Math.PI * 2 + phase);
    const shortWave = Math.sin((i / 2.5) + phase * 0.7);
    const pulse = i % 7 === 0 ? amplitude * (0.45 + Math.abs(seededNoise(i))) : 0;
    const event = ((seed + i * 19) % 11) === 0 ? amplitude * 0.62 : 0;
    let target = base;

    if (mode === "diurnal") target = base + dayWave * amplitude * 0.95 + shortWave * amplitude * 0.22;
    else if (mode === "pulse") target = base + dayWave * amplitude * 0.26 + pulse;
    else if (mode === "drift") target = base + ((i - 12) / 12) * amplitude * 0.52 + shortWave * amplitude * 0.2;
    else if (mode === "episodic") target = base + shortWave * amplitude * 0.25 + event;
    else target = base + shortWave * amplitude * 0.15;

    const noise = seededNoise(i) * amplitude * volatility;
    running += (target - running) * 0.32 + noise;
    if (base >= 0) running = Math.max(0, running);

    points.push({
      value: Number(running.toFixed(4)),
      timestamp: ts.toISOString(),
    });
  }

  if (points.length) {
    const last = points[points.length - 1].value;
    const correction = base - last;
    points.forEach((point, idx) => {
      const corrected = point.value + correction * (idx / (points.length - 1));
      point.value = Number((base >= 0 ? Math.max(0, corrected) : corrected).toFixed(4));
    });
  }

  return points;
}

function buildCardsForPlan(plan, liveReadings, location) {
  const liveByCanonical = new Map();
  liveReadings.forEach((reading) => {
    const canonicalNorm = normalizeKey(reading.canonicalKey);
    if (!liveByCanonical.has(canonicalNorm)) liveByCanonical.set(canonicalNorm, []);
    liveByCanonical.get(canonicalNorm).push(reading);
  });

  const seenPhrases = new Set();
  const selectedPlan = plan.filter((parameter) => {
    const key = normalizeKey(parameter.phraseNorm || parameter.label);
    if (seenPhrases.has(key)) return false;
    seenPhrases.add(key);
    return true;
  });

  return selectedPlan.map((parameter, index) => {
    const canonicalNorm = normalizeKey(parameter.canonicalKey);
    const bucket = liveByCanonical.get(canonicalNorm) || [];
    const observed = bucket.shift() || null;
    const value = observed ? Number(observed.value) : assumedFromLocation(parameter, location, index);
    const timestamp = observed ? observed.timestamp : new Date().toISOString();
    const unit = observed?.unit || parameter.unit;
    const source = observed ? "mongo" : "extended";

    const card = {
      key: parameter.key,
      canonicalKey: parameter.canonicalKey,
      label: parameter.label,
      category: parameter.category,
      color: CATEGORY_COLORS[parameter.category] || CATEGORY_COLORS.other,
      unit,
      value,
      source,
      timestamp,
    };

    card.trendPoints = createTrendSeries(card, location);
    return card;
  });
}

function decimalsForUnit(unit) {
  if (!unit) return 1;
  if (unit === "pH" || unit === "nD") return 3;
  if (["%", "hPa", "m/s", "mm", "°C", "°", "bar", "days", "h", "ppm", "ppb"].includes(unit)) return 1;
  if (["kPa", "dS/m", "mg/L", "mg/kg", "ug/m3", "mm/day", "kWh/day"].includes(unit)) return 2;
  return 2;
}

function compass(deg) {
  const d = ((deg % 360) + 360) % 360;
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return dirs[Math.round(d / 22.5) % 16];
}

function formatValue(value, unit) {
  const num = Number(value);
  if (!Number.isFinite(num)) return { valueText: "--", unitText: unit || "" };
  if (unit === "°") return { valueText: `${num.toFixed(0)}°`, unitText: compass(num) };
  return { valueText: num.toFixed(decimalsForUnit(unit)), unitText: unit || "" };
}

function drawSparkline(canvas, points, color) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width = canvas.clientWidth;
  const h = canvas.height = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);
  if (!points.length) return;

  const values = points.map((p) => Number(p.value));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 0.0001);

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  points.forEach((point, i) => {
    const x = (i / (points.length - 1)) * (w - 8) + 4;
    const y = h - ((point.value - min) / span) * (h - 10) - 5;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function formatAxisTime(timestamp) {
  const parsed = new Date(timestamp);
  if (!Number.isFinite(parsed.getTime())) return "--:--";
  return parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function computeStats(points) {
  const values = points.map((point) => Number(point.value)).filter((value) => Number.isFinite(value));
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + ((value - avg) ** 2), 0) / values.length;
  const std = Math.sqrt(variance);
  const start = values[0];
  const end = values[values.length - 1];
  return {
    samples: values.length,
    min,
    max,
    avg,
    std,
    delta: end - start,
    latest: end,
  };
}

function renderGraphDetails(card) {
  if (!els.graphMeta || !els.graphStats) return;
  const stats = computeStats(card.trendPoints);
  els.graphMeta.textContent = `${card.label} · 24h window · ${state.currentLocation.name}`;

  if (!stats) {
    els.graphStats.innerHTML = "";
    return;
  }

  const unit = card.unit || "";
  const statChip = (label, value) => `<span class="graph-chip"><b>${escapeHtml(label)}</b> ${escapeHtml(value)}</span>`;
  els.graphStats.innerHTML = [
    statChip("Samples", String(stats.samples)),
    statChip("Min", `${stats.min.toFixed(decimalsForUnit(unit))} ${unit}`.trim()),
    statChip("Max", `${stats.max.toFixed(decimalsForUnit(unit))} ${unit}`.trim()),
    statChip("Average", `${stats.avg.toFixed(decimalsForUnit(unit))} ${unit}`.trim()),
    statChip("Std Dev", `${stats.std.toFixed(decimalsForUnit(unit))} ${unit}`.trim()),
    statChip("24h Shift", `${stats.delta >= 0 ? "+" : ""}${stats.delta.toFixed(decimalsForUnit(unit))} ${unit}`.trim()),
  ].join("");
}

function drawGraph(card) {
  const points = card.trendPoints || [];
  if (points.length < 2) {
    log("Graph skipped: insufficient points", { parameter: card.label });
    return;
  }

  const canvas = els.graphCanvas;
  const ctx = canvas.getContext("2d");
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  const cssWidth = canvas.clientWidth || 920;
  const cssHeight = canvas.clientHeight || 320;
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = cssWidth;
  const h = cssHeight;
  const pad = { top: 28, right: 18, bottom: 42, left: 58 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const values = points.map((point) => Number(point.value));
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const rawSpan = Math.max(rawMax - rawMin, 0.0001);
  const minPad = Math.max(rawSpan * 0.14, Math.abs(rawMax) * 0.015, 0.05);
  const min = rawMin - minPad;
  const max = rawMax + minPad;
  const span = Math.max(max - min, 0.0001);
  const xStep = points.length > 1 ? plotW / (points.length - 1) : plotW;
  const desiredTickCount = w < 520 ? 4 : 6;
  const tickIndices = Array.from({ length: desiredTickCount + 1 }, (_, i) => Math.round((i * (points.length - 1)) / desiredTickCount))
    .filter((idx, pos, arr) => idx >= 0 && idx < points.length && arr.indexOf(idx) === pos);
  const gridTicks = 5;
  const yValueFor = (y) => min + ((h - pad.bottom - y) / plotH) * span;
  const pointFor = (point, index) => ({
    x: pad.left + index * xStep,
    y: pad.top + plotH - ((Number(point.value) - min) / span) * plotH,
  });

  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#ffffff");
  bg.addColorStop(1, "#f7fbf4");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(79, 122, 63, 0.08)";
  ctx.fillRect(pad.left, pad.top, plotW, plotH);

  ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
  ctx.lineWidth = 1;
  ctx.setLineDash([]);
  for (let i = 0; i <= gridTicks; i += 1) {
    const y = pad.top + (i / gridTicks) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
  }
  const xTickCount = Math.min(points.length - 1, 6);
  for (let i = 0; i <= xTickCount; i += 1) {
    const x = pad.left + (i / Math.max(xTickCount, 1)) * plotW;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, h - pad.bottom);
    ctx.stroke();
  }

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, h - pad.bottom);
  ctx.lineTo(w - pad.right, h - pad.bottom);
  ctx.stroke();

  const pointsPx = points.map(pointFor);
  const areaGradient = ctx.createLinearGradient(0, pad.top, 0, h - pad.bottom);
  areaGradient.addColorStop(0, `${card.color}66`);
  areaGradient.addColorStop(1, `${card.color}00`);
  ctx.beginPath();
  pointsPx.forEach((point, i) => {
    if (i === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.lineTo(pointsPx[pointsPx.length - 1].x, h - pad.bottom);
  ctx.lineTo(pointsPx[0].x, h - pad.bottom);
  ctx.closePath();
  ctx.fillStyle = areaGradient;
  ctx.fill();

  ctx.strokeStyle = card.color;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  pointsPx.forEach((point, i) => {
    if (i === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();

  pointsPx.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = card.color;
    ctx.stroke();
  });

  ctx.fillStyle = "#334155";
  ctx.font = "12px Segoe UI";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= gridTicks; i += 1) {
    const y = pad.top + (i / gridTicks) * plotH;
    const value = yValueFor(y);
    ctx.fillText(value.toFixed(decimalsForUnit(card.unit)), 8, y);
  }

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#475569";
  ctx.font = "12px Segoe UI";
  ctx.fillText(`Latest · ${Number(points[points.length - 1].value).toFixed(decimalsForUnit(card.unit))} ${card.unit || ""}`.trim(), pad.left, 18);
  ctx.fillText(`Range · ${min.toFixed(decimalsForUnit(card.unit))} to ${max.toFixed(decimalsForUnit(card.unit))} ${card.unit || ""}`.trim(), pad.left + 180, 18);

  tickIndices.forEach((idx) => {
    const tick = points[idx];
    if (!tick) return;
    const x = pointFor(tick, idx).x;
    const label = formatAxisTime(tick.timestamp);
    const width = ctx.measureText(label).width;
    ctx.fillText(label, x - width / 2, h - 12);
  });

  ctx.save();
  ctx.translate(16, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#64748b";
  ctx.fillText(card.unit ? `Value (${card.unit})` : "Value", 0, 0);
  ctx.restore();
  ctx.fillStyle = "#64748b";
  ctx.fillText("Time", w - pad.right - 34, h - 14);

  if (els.graphTitle) els.graphTitle.textContent = card.label;
  state.graphPayload = card;
  renderGraphDetails(card);
  openGraphModal();
}

function openGraphModal() {
  if (!els.graphModal) return;
  els.graphModal.classList.add("open");
  els.graphModal.setAttribute("aria-hidden", "false");
}

function closeGraphModal() {
  if (!els.graphModal) return;
  els.graphModal.classList.remove("open");
  els.graphModal.setAttribute("aria-hidden", "true");
}

function downloadGraphData() {
  const payload = state.graphPayload;
  if (!payload || !payload.trendPoints?.length) return;

  const rows = ["timestamp,parameter,value,unit,source,location"];
  payload.trendPoints.forEach((point) => {
    rows.push([
      point.timestamp,
      `"${payload.label.replace(/"/g, '""')}"`,
      Number(point.value).toFixed(decimalsForUnit(payload.unit)),
      payload.unit || "",
      payload.source,
      state.currentLocation.name,
    ].join(","));
  });

  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeName = payload.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  a.href = url;
  a.download = `${safeName}-timeseries.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  log("Graph data downloaded", {
    parameter: payload.label,
    samples: payload.trendPoints.length,
    source: payload.source,
  });
}

function runGraphAnalysis() {
  const payload = state.graphPayload;
  if (!payload) return;
  const stats = computeStats(payload.trendPoints || []);
  log("Analysis package prepared", {
    parameter: payload.label,
    source: payload.source,
    samples: stats?.samples || 0,
    average: stats ? Number(stats.avg.toFixed(3)) : "--",
    location: state.currentLocation.name,
  });
  if (els.graphMeta) {
    els.graphMeta.textContent = `${payload.label} · Analysis-ready dataset prepared with 24h trend summary and downloadable time-series.`;
  }
}

function renderSensors(cards) {
  if (!els.sensorGrid) return;
  els.sensorGrid.innerHTML = "";
  const visibleCards = state.showAllSensors ? cards : cards.slice(0, SENSOR_PRIORITY_LIMIT);

  visibleCards.forEach((card) => {
    const formatted = formatValue(card.value, card.unit);
    const sourceBadge = "Sensor";
    const sourceClass = "mongo";

    const node = document.createElement("article");
    node.className = "sensor-card";
    node.innerHTML = `
      <div class="sensor-head">
        <div class="sensor-title">${escapeHtml(card.label)}</div>
        <span class="badge ${sourceClass}">${escapeHtml(sourceBadge)}</span>
      </div>
      <div>
        <div class="sensor-value">${escapeHtml(formatted.valueText)}</div>
        <div class="sensor-unit">${escapeHtml(formatted.unitText || card.unit || "")}</div>
      </div>
      <canvas class="spark"></canvas>
      <div class="sensor-foot">
        <small>${escapeHtml(card.category.replace("_", " "))}</small>
        <button type="button">Graph</button>
      </div>
    `;

    drawSparkline(node.querySelector(".spark"), card.trendPoints, card.color);
    node.querySelector("button").addEventListener("click", () => drawGraph(card));
    els.sensorGrid.appendChild(node);
  });

  if (els.sensorCount) els.sensorCount.textContent = String(cards.length);
  if (els.sensorMeta) {
    if (cards.length > SENSOR_PRIORITY_LIMIT) {
      els.sensorMeta.textContent = `${visibleCards.length} shown of ${cards.length} parameters`;
    } else {
      els.sensorMeta.textContent = `${cards.length} parameters`;
    }
  }
  if (els.sensorExpandBtn) {
    const canExpand = cards.length > SENSOR_PRIORITY_LIMIT;
    els.sensorExpandBtn.style.display = canExpand ? "" : "none";
    if (canExpand) els.sensorExpandBtn.textContent = state.showAllSensors ? "Show Less ▲" : "Show All ▼";
  }
}

function renderRelays(relays) {
  if (!els.relayGrid) return;
  els.relayGrid.innerHTML = "";
  const visibleRelays = state.showAllRelays ? relays : relays.slice(0, RELAY_PRIORITY_LIMIT);

  visibleRelays.forEach((relay) => {
    const on = Number(relay.state) === 1;
    const node = document.createElement("article");
    node.className = "relay-card";
    node.innerHTML = `
      <div class="relay-row">
        <strong>${escapeHtml(relay.name)}</strong>
        <span class="pill ${on ? "on" : "off"}">${on ? "ON" : "OFF"}</span>
      </div>
      <small>${escapeHtml(relay.device_type)} · ${escapeHtml(relay.node_type)}</small>
      <div class="relay-row">
        <small>Control</small>
        <button type="button" class="${on ? "" : "primary"}">${on ? "Turn OFF" : "Turn ON"}</button>
      </div>
    `;

    node.querySelector("button").addEventListener("click", () => {
      relay.state = on ? 0 : 1;
      renderRelays(state.relays);
      log("Relay state changed", { relay: relay.name, state: relay.state ? "ON" : "OFF" });
    });

    els.relayGrid.appendChild(node);
  });

  if (els.relayCount) els.relayCount.textContent = String(relays.length);
  if (els.relayMeta) {
    if (relays.length > RELAY_PRIORITY_LIMIT) {
      els.relayMeta.textContent = `${visibleRelays.length} shown of ${relays.length} relays`;
    } else {
      els.relayMeta.textContent = `${relays.length} relays`;
    }
  }
  if (els.relayExpandBtn) {
    const canExpand = relays.length > RELAY_PRIORITY_LIMIT;
    els.relayExpandBtn.style.display = canExpand ? "" : "none";
    if (canExpand) els.relayExpandBtn.textContent = state.showAllRelays ? "Show Less ▲" : "Show All ▼";
  }
}

function zoneDateLabel(value) {
  if (!value) return "--";
  const dt = new Date(value);
  if (!Number.isFinite(dt.getTime())) return value;
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function renderZones(zones) {
  if (!els.zoneGrid) return;
  els.zoneGrid.innerHTML = "";

  zones.forEach((zone) => {
    const insight = zoneInsightFor(zone);
    const node = document.createElement("article");
    node.className = "zone-card";
    node.tabIndex = 0;
    node.setAttribute("role", "button");
    node.title = "Open zone details";
    node.innerHTML = `
      <div class="zone-head">
        <div class="zone-name">${escapeHtml(zone.name)}</div>
        <span class="zone-crop">${escapeHtml(zone.cropType)}</span>
      </div>
      <div class="zone-summary">
        <span><b>Management:</b> ${escapeHtml(insight.mode)}</span>
        <span><b>Pesticide:</b> ${escapeHtml(insight.pesticide)}</span>
        <span><b>Offset:</b> ${escapeHtml(insight.carbonStatus)}</span>
      </div>
      <div class="zone-meta">
        <span><b>Sown:</b> ${escapeHtml(zoneDateLabel(zone.sownTime))}</span>
        <span><b>Harvested:</b> ${escapeHtml(zoneDateLabel(zone.harvestedTime))}</span>
        <span><b>Pred. Germination:</b> ${escapeHtml(zoneDateLabel(zone.predictedGerminationTime))}</span>
        <span><b>Vegetative State:</b> ${escapeHtml(zone.vegetativeState)}</span>
        <span><b>Nutrients Added:</b> ${escapeHtml(zone.nutrientsAdded)}</span>
        <span><b>Est. Vegetative:</b> ${escapeHtml(zoneDateLabel(zone.estimatedVegetativeDate))}</span>
        <span><b>Est. Yield:</b> ${escapeHtml(zoneDateLabel(zone.estimatedYieldDate))}</span>
      </div>
      <div class="zone-actions">
        <button type="button" data-action="view">View</button>
        <button type="button" data-action="edit">Edit</button>
      </div>
    `;
    node.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      renderZoneDetails(zone);
    });
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        renderZoneDetails(zone);
      }
    });
    node.querySelector('[data-action="view"]').addEventListener("click", () => renderZoneDetails(zone));
    node.querySelector('[data-action="edit"]').addEventListener("click", () => startEditZone(zone.id));
    els.zoneGrid.appendChild(node);
  });

  if (els.zoneMeta) els.zoneMeta.textContent = `${zones.length} zones`;
}

function openZoneDrawer() {
  if (els.zoneDrawer) {
    els.zoneDrawer.classList.add("open");
    els.zoneDrawer.setAttribute("aria-hidden", "false");
  }
  if (els.zoneDrawerBackdrop) els.zoneDrawerBackdrop.hidden = false;
}

function closeZoneDrawer() {
  if (els.zoneDrawer) {
    els.zoneDrawer.classList.remove("open");
    els.zoneDrawer.setAttribute("aria-hidden", "true");
  }
  if (els.zoneDrawerBackdrop) els.zoneDrawerBackdrop.hidden = true;
}

function openScheduleDrawer() {
  if (els.scheduleDrawer) {
    els.scheduleDrawer.classList.add("open");
    els.scheduleDrawer.setAttribute("aria-hidden", "false");
  }
  if (els.scheduleDrawerBackdrop) els.scheduleDrawerBackdrop.hidden = false;
}

function closeScheduleDrawer() {
  if (els.scheduleDrawer) {
    els.scheduleDrawer.classList.remove("open");
    els.scheduleDrawer.setAttribute("aria-hidden", "true");
  }
  if (els.scheduleDrawerBackdrop) els.scheduleDrawerBackdrop.hidden = true;
}

function resetZoneForm() {
  if (!els.zoneForm) return;
  els.zoneForm.reset();
  if (els.zoneEditId) els.zoneEditId.value = "";
  if (els.zoneFormTitle) els.zoneFormTitle.textContent = "Add Zone";
}

function startEditZone(zoneId) {
  const zone = state.zones.find((item) => item.id === zoneId);
  if (!zone || !els.zoneForm) return;

  els.zoneEditId.value = zone.id;
  els.zoneNameInput.value = zone.name;
  els.zoneCropInput.value = zone.cropType;
  els.zoneSownInput.value = zone.sownTime || "";
  els.zoneHarvestInput.value = zone.harvestedTime || "";
  els.zoneGerminationInput.value = zone.predictedGerminationTime || "";
  els.zoneVegetativeStateInput.value = zone.vegetativeState || "";
  els.zoneNutrientsInput.value = zone.nutrientsAdded || "";
  els.zoneVegetativeDateInput.value = zone.estimatedVegetativeDate || "";
  els.zoneYieldDateInput.value = zone.estimatedYieldDate || "";
  if (els.zoneFormTitle) els.zoneFormTitle.textContent = "Edit Zone";
  openZoneDrawer();
}

function upsertZoneFromForm(event) {
  event.preventDefault();
  const payload = {
    name: els.zoneNameInput.value.trim(),
    cropType: els.zoneCropInput.value,
    sownTime: els.zoneSownInput.value,
    harvestedTime: els.zoneHarvestInput.value,
    predictedGerminationTime: els.zoneGerminationInput.value,
    vegetativeState: els.zoneVegetativeStateInput.value.trim(),
    nutrientsAdded: els.zoneNutrientsInput.value.trim(),
    estimatedVegetativeDate: els.zoneVegetativeDateInput.value,
    estimatedYieldDate: els.zoneYieldDateInput.value,
  };

  if (!payload.name || !payload.sownTime || !payload.predictedGerminationTime || !payload.vegetativeState || !payload.nutrientsAdded || !payload.estimatedVegetativeDate || !payload.estimatedYieldDate) {
    log("Zone validation failed", { reason: "Missing required fields" });
    return;
  }

  const editId = els.zoneEditId.value;
  if (editId) {
    const target = state.zones.find((zone) => zone.id === editId);
    if (target) Object.assign(target, payload);
    log("Zone updated", { zone: payload.name, crop: payload.cropType });
  } else {
    state.zones.push({ id: `zone-${Date.now()}`, ...payload });
    log("Zone added", { zone: payload.name, crop: payload.cropType });
  }

  renderZones(state.zones);
  resetZoneForm();
  closeZoneDrawer();
}

function scheduleStatusClass(status) {
  if (status === "Active") return "schedule-status-active";
  if (status === "Queued") return "schedule-status-queued";
  return "schedule-status-default";
}

function renderSchedules(schedules) {
  if (!els.scheduleGrid) return;
  els.scheduleGrid.innerHTML = "";

  schedules.forEach((schedule) => {
    const node = document.createElement("article");
    node.className = "schedule-card";
    const durationText = `${schedule.duration} min`;
    const trigger = schedule.trigger
      ? `${schedule.trigger.parameter} ${schedule.trigger.operator} ${schedule.trigger.value} ${schedule.trigger.unit || ""}`.trim()
      : "No trigger";

    node.innerHTML = `
      <div class="schedule-head">
        <strong>${escapeHtml(schedule.type)}</strong>
        <span class="schedule-status ${scheduleStatusClass(schedule.status)}">${escapeHtml(schedule.status)}</span>
      </div>
      <div class="schedule-name">${escapeHtml(schedule.name)}</div>
      <div class="schedule-meta">
        <span><b>Zone:</b> ${escapeHtml(schedule.zone)}</span>
        <span><b>Start:</b> ${escapeHtml(schedule.startTime)}</span>
        <span><b>Duration:</b> ${escapeHtml(durationText)}</span>
        <span><b>Trigger:</b> ${escapeHtml(trigger)}</span>
      </div>
      <div class="schedule-actions">
        <button type="button" data-action="edit">Edit</button>
        <button type="button" data-action="toggle" class="${schedule.status === "Active" ? "" : "primary"}">${schedule.status === "Active" ? "Pause" : "Activate"}</button>
      </div>
    `;

    node.querySelector('[data-action="edit"]').addEventListener("click", () => startEditSchedule(schedule.id));
    node.querySelector('[data-action="toggle"]').addEventListener("click", () => toggleSchedule(schedule.id));
    els.scheduleGrid.appendChild(node);
  });

  if (els.scheduleMeta) els.scheduleMeta.textContent = `${schedules.length} schedules`;
}

function formatTimeForDisplay(timeValue) {
  const [hh, mm] = String(timeValue || "06:00").split(":");
  const h = Number(hh);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour).padStart(2, "0")}:${mm} ${suffix}`;
}

function formatTimeForInput(displayValue) {
  if (!displayValue || !displayValue.includes(" ")) return displayValue || "06:00";
  const [hm, suffix] = displayValue.split(" ");
  let [h, m] = hm.split(":").map(Number);
  if (suffix === "PM" && h !== 12) h += 12;
  if (suffix === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function triggerOptionUnit(parameterLabel) {
  const item = state.parameterPlan.find((parameter) => parameter.label === parameterLabel);
  return item?.unit || "";
}

function resetScheduleForm() {
  if (!els.scheduleForm) return;
  els.scheduleForm.reset();
  if (els.scheduleEditId) els.scheduleEditId.value = "";
  if (els.scheduleFormTitle) els.scheduleFormTitle.textContent = "Add Schedule";
  if (els.scheduleStartInput) els.scheduleStartInput.value = "06:00";
  if (els.scheduleDurationInput) els.scheduleDurationInput.value = "20";
}

function startEditSchedule(scheduleId) {
  const schedule = state.schedules.find((item) => item.id === scheduleId);
  if (!schedule) return;
  if (!els.scheduleForm) return;

  els.scheduleEditId.value = schedule.id;
  els.scheduleNameInput.value = schedule.name;
  els.scheduleTypeInput.value = schedule.type;
  els.scheduleZoneInput.value = schedule.zone;
  els.scheduleStartInput.value = formatTimeForInput(schedule.startTime);
  els.scheduleDurationInput.value = String(schedule.duration);
  els.triggerParameterInput.value = schedule.trigger?.parameter || "";
  els.triggerOperatorInput.value = schedule.trigger?.operator || "<";
  els.triggerValueInput.value = String(schedule.trigger?.value ?? 30);
  if (els.scheduleFormTitle) els.scheduleFormTitle.textContent = "Edit Schedule";
  openScheduleDrawer();
}

function toggleSchedule(scheduleId) {
  const schedule = state.schedules.find((item) => item.id === scheduleId);
  if (!schedule) return;
  schedule.status = schedule.status === "Active" ? "Paused" : "Active";
  renderSchedules(state.schedules);
  log("Schedule status changed", { schedule: schedule.name, status: schedule.status });
}

function populateTriggerParameterOptions() {
  if (!els.triggerParameterInput) return;
  const unique = [];
  const seen = new Set();
  state.parameterPlan.forEach((parameter) => {
    if (!seen.has(parameter.label)) {
      seen.add(parameter.label);
      unique.push(parameter);
    }
  });

  const current = els.triggerParameterInput.value;
  els.triggerParameterInput.innerHTML = "";
  unique.forEach((parameter) => {
    const option = document.createElement("option");
    option.value = parameter.label;
    option.textContent = `${parameter.label} (${parameter.unit || "index"})`;
    option.dataset.unit = parameter.unit || "";
    els.triggerParameterInput.appendChild(option);
  });
  if (current && unique.some((parameter) => parameter.label === current)) {
    els.triggerParameterInput.value = current;
  }
}

function upsertScheduleFromForm(event) {
  event.preventDefault();
  const name = els.scheduleNameInput.value.trim();
  const type = els.scheduleTypeInput.value;
  const zone = els.scheduleZoneInput.value.trim();
  const startInput = els.scheduleStartInput.value;
  const duration = Math.max(1, Number(els.scheduleDurationInput.value) || 20);
  const triggerParameter = els.triggerParameterInput.value;
  const triggerOperator = els.triggerOperatorInput.value;
  const triggerValue = Number(els.triggerValueInput.value);
  const triggerUnit = triggerOptionUnit(triggerParameter);
  const editId = els.scheduleEditId.value;

  if (!name || !zone || !startInput) {
    log("Schedule validation failed", { reason: "Missing required fields" });
    return;
  }

  const payload = {
    type,
    name,
    zone,
    startTime: formatTimeForDisplay(startInput),
    duration,
    status: "Queued",
    trigger: {
      parameter: triggerParameter,
      operator: triggerOperator,
      value: Number.isFinite(triggerValue) ? triggerValue : 0,
      unit: triggerUnit,
    },
  };

  if (editId) {
    const target = state.schedules.find((schedule) => schedule.id === editId);
    if (target) {
      Object.assign(target, payload, { status: target.status || "Queued" });
      log("Schedule updated", { schedule: target.name, trigger: `${triggerParameter} ${triggerOperator} ${triggerValue}` });
    }
  } else {
    const id = `schedule-${Date.now()}`;
    state.schedules.push({ id, ...payload });
    log("Schedule added", { schedule: name, trigger: `${triggerParameter} ${triggerOperator} ${triggerValue}` });
  }

  renderSchedules(state.schedules);
  resetScheduleForm();
  closeScheduleDrawer();
}

function updateContextPanel(observedCount, totalCount) {
  if (els.locationName) els.locationName.textContent = state.currentLocation.name;
  if (els.locationCoords) {
    els.locationCoords.textContent = `${state.currentLocation.lat.toFixed(4)}, ${state.currentLocation.lon.toFixed(4)} · ${state.currentLocation.climate}`;
  }
  if (els.contextMeta) els.contextMeta.textContent = `${totalCount} unique parameters synced`;
  if (els.contextSubline) {
    els.contextSubline.textContent = "Priority telemetry on top. Full parameter stack available below.";
  }
  if (els.parameterScope) els.parameterScope.textContent = `${totalCount} audited parameters`;
  if (els.assumptionNote) {
    els.assumptionNote.textContent = `Feed calibrated to ${state.currentLocation.climate} field behavior and sensor profile.`;
  }
}

function updateSummary() {
  const current = state.currentLocation;
  if (els.farmName) els.farmName.textContent = current.name;
  if (els.farmType) els.farmType.textContent = current.farmType || DEMO_FARM.type;
  if (els.farmSize) els.farmSize.textContent = `${Number(current.farmSize || DEMO_FARM.size.value).toFixed(1)} ${DEMO_FARM.size.unit}`;
  if (els.sourceType) els.sourceType.textContent = "Farm Stream";
  if (els.topFarmLink) els.topFarmLink.textContent = `Soil Eco / ${current.name}`;
}

function loadDashboard() {
  const farmId = state.currentLocation.id;
  const liveReadings = normalizeLiveReadings(buildLiveReadingsForLocation(state.currentLocation));
  state.sensors = buildCardsForPlan(state.parameterPlan, liveReadings, state.currentLocation);

  if (!state.relays.length) {
    state.relays = DEMO_RELAYS_TEMPLATE.map((relay) => ({ ...relay }));
  }
  if (!state.schedulesByFarm[farmId]) state.schedulesByFarm[farmId] = seedSchedulesForFarm(state.currentLocation);
  if (!state.zonesByFarm[farmId]) state.zonesByFarm[farmId] = seedZonesForFarm(state.currentLocation);
  state.schedules = state.schedulesByFarm[farmId];
  state.zones = state.zonesByFarm[farmId];

  updateSummary();
  renderPriorityContextCards();
  renderFieldIntelligence();
  renderSensors(state.sensors);
  renderRelays(state.relays);
  renderZones(state.zones);
  renderSchedules(state.schedules);
  populateTriggerParameterOptions();
  updateContextPanel(liveReadings.length, state.sensors.length);

  log("Dashboard refreshed", {
    location: state.currentLocation.name,
    observed: liveReadings.length,
    totalParameters: state.sensors.length,
    schedules: state.schedules.length,
  });
}

function bindEvents() {
  if (els.reloadBtn) els.reloadBtn.addEventListener("click", loadDashboard);
  if (els.locationSelect) {
    els.locationSelect.addEventListener("change", (event) => {
      state.currentLocation = getLocationById(event.target.value);
      closeZoneDrawer();
      closeScheduleDrawer();
      loadDashboard();
    });
  }
  if (els.sensorExpandBtn) {
    els.sensorExpandBtn.addEventListener("click", () => {
      state.showAllSensors = !state.showAllSensors;
      renderSensors(state.sensors);
      log(state.showAllSensors ? "Expanded full parameter list" : "Collapsed to priority parameters", {
        visible: state.showAllSensors ? state.sensors.length : Math.min(SENSOR_PRIORITY_LIMIT, state.sensors.length),
        total: state.sensors.length,
      });
    });
  }
  if (els.relayExpandBtn) {
    els.relayExpandBtn.addEventListener("click", () => {
      state.showAllRelays = !state.showAllRelays;
      renderRelays(state.relays);
      log(state.showAllRelays ? "Expanded relay switchboard" : "Compacted relay switchboard", {
        visible: state.showAllRelays ? state.relays.length : Math.min(RELAY_PRIORITY_LIMIT, state.relays.length),
        total: state.relays.length,
      });
    });
  }
  if (els.soilDownloadBtn) {
    els.soilDownloadBtn.addEventListener("click", downloadSoilReport);
  }
  if (els.viLayerToggleBtn) {
    els.viLayerToggleBtn.addEventListener("click", toggleViLayer);
  }
  if (els.graphCloseBtn) els.graphCloseBtn.addEventListener("click", closeGraphModal);
  if (els.graphDownloadBtn) els.graphDownloadBtn.addEventListener("click", downloadGraphData);
  if (els.graphAnalysisBtn) els.graphAnalysisBtn.addEventListener("click", runGraphAnalysis);
  if (els.graphCarbonAuditBtn) els.graphCarbonAuditBtn.addEventListener("click", prepareDataForCarbonAudit);
  if (els.graphModal) {
    els.graphModal.addEventListener("click", (event) => {
      if (event.target === els.graphModal) closeGraphModal();
    });
  }
  if (els.zoneDetailCloseBtn) els.zoneDetailCloseBtn.addEventListener("click", closeZoneDetailModal);
  if (els.zoneDetailModal) {
    els.zoneDetailModal.addEventListener("click", (event) => {
      if (event.target === els.zoneDetailModal) closeZoneDetailModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeGraphModal();
      closeZoneDrawer();
      closeScheduleDrawer();
      closeZoneDetailModal();
    }
  });

  if (els.scheduleForm) els.scheduleForm.addEventListener("submit", upsertScheduleFromForm);
  if (els.zoneForm) els.zoneForm.addEventListener("submit", upsertZoneFromForm);
  if (els.newZoneBtn) {
    els.newZoneBtn.addEventListener("click", () => {
      resetZoneForm();
      openZoneDrawer();
      log("Zone drawer opened", { mode: "add" });
    });
  }
  if (els.zoneDrawerCloseBtn) {
    els.zoneDrawerCloseBtn.addEventListener("click", closeZoneDrawer);
  }
  if (els.zoneDrawerBackdrop) {
    els.zoneDrawerBackdrop.addEventListener("click", closeZoneDrawer);
  }
  if (els.newScheduleBtn) {
    els.newScheduleBtn.addEventListener("click", () => {
      resetScheduleForm();
      openScheduleDrawer();
      log("Schedule drawer opened", { mode: "add" });
    });
  }
  if (els.scheduleDrawerCloseBtn) {
    els.scheduleDrawerCloseBtn.addEventListener("click", closeScheduleDrawer);
  }
  if (els.scheduleDrawerBackdrop) {
    els.scheduleDrawerBackdrop.addEventListener("click", closeScheduleDrawer);
  }
  if (els.cancelZoneBtn) {
    els.cancelZoneBtn.addEventListener("click", () => {
      resetZoneForm();
      closeZoneDrawer();
      log("Zone edit cancelled");
    });
  }
  if (els.cancelScheduleBtn) {
    els.cancelScheduleBtn.addEventListener("click", () => {
      resetScheduleForm();
      closeScheduleDrawer();
      log("Schedule edit cancelled");
    });
  }
}

function init() {
  initLocationOptions();
  state.parameterPlan = buildClientParameterPlan();
  bindEvents();
  resetScheduleForm();
  resetZoneForm();
  closeZoneDrawer();
  closeScheduleDrawer();
  loadDashboard();
  log("Dashboard auto-loaded with unified farm telemetry. No login required.");
}

init();
