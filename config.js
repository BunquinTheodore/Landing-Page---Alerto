// Alerto Configuration File
// API Keys and Settings

const CONFIG = {
    // API Keys (Replace with your actual keys)
    API_KEYS: {
        OPENWEATHER: 'your_openweather_api_key_here',
        HUGGINGFACE: 'your_huggingface_token_here',
        // Add other API keys as needed
    },

    // API Endpoints
    ENDPOINTS: {
        OPENWEATHER: {
            CURRENT: 'https://api.openweathermap.org/data/2.5/weather',
            FORECAST: 'https://api.openweathermap.org/data/2.5/forecast',
            ONECALL: 'https://api.openweathermap.org/data/3.0/onecall'
        },
        HUGGINGFACE: {
            CLIP: 'https://api-inference.huggingface.co/models/openai/clip-vit-base-patch32',
            DISTILBERT: 'https://api-inference.huggingface.co/models/distilbert-base-uncased'
        },
        NOAA: {
            STORMS: 'https://www.nhc.noaa.gov/gis/',
            FORECASTS: 'https://nomads.ncep.noaa.gov/'
        },
        JTWC: {
            WARNINGS: 'https://www.metoc.navy.mil/jtwc/products/',
            TRACKS: 'https://www.metoc.navy.mil/jtwc/jtwc.html'
        },
        PAGASA: {
            ADVISORIES: 'https://www.pagasa.dost.gov.ph/',
            RADAR: 'https://www.pagasa.dost.gov.ph/index.php/weather/weather-radar'
        },
        OSM: {
            NOMINATIM: 'https://nominatim.openstreetmap.org/search',
            TILES: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        },
        NASA: {
            GIBS: 'https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/',
            WORLDVIEW: 'https://worldview.earthdata.nasa.gov/'
        },
        GDACS: {
            ALERTS: 'https://www.gdacs.org/xml/rss.xml',
            API: 'https://www.gdacs.org/gdacsapi/api/'
        },
        PHIVOLCS: {
            EARTHQUAKES: 'https://earthquake.phivolcs.dost.gov.ph/',
            BULLETINS: 'https://www.phivolcs.dost.gov.ph/'
        }
    },

    // Default Settings
    SETTINGS: {
        // Map Configuration
        MAP: {
            DEFAULT_CENTER: [14.5995, 120.9842], // Manila coordinates
            DEFAULT_ZOOM: 6,
            MIN_ZOOM: 5,
            MAX_ZOOM: 18
        },

        // Weather Settings
        WEATHER: {
            UPDATE_INTERVAL: 300000, // 5 minutes in milliseconds
            UNITS: 'metric', // metric, imperial, kelvin
            LANGUAGE: 'en'
        },

        // Report Settings
        REPORTS: {
            MAX_IMAGE_SIZE: 5242880, // 5MB in bytes
            ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
            AUTO_REFRESH_INTERVAL: 60000, // 1 minute
            VERIFICATION_THRESHOLD: 0.7 // AI confidence threshold
        },

        // Alert Settings
        ALERTS: {
            REFRESH_INTERVAL: 180000, // 3 minutes
            NOTIFICATION_DURATION: 5000, // 5 seconds
            MAX_ALERTS_DISPLAY: 10
        },

        // Storm Tracking
        STORMS: {
            UPDATE_INTERVAL: 900000, // 15 minutes
            FORECAST_HOURS: [24, 48, 72, 120, 168], // Forecast intervals
            WIND_SPEED_UNITS: 'kmh' // kmh, mph, ms
        }
    },

    // Philippines Geographic Data
    PHILIPPINES: {
        BOUNDS: {
            NORTH: 21.5,
            SOUTH: 4.5,
            EAST: 127.0,
            WEST: 116.0
        },
        MAJOR_CITIES: [
            { name: 'Manila', lat: 14.5995, lng: 120.9842, region: 'NCR' },
            { name: 'Quezon City', lat: 14.6760, lng: 121.0437, region: 'NCR' },
            { name: 'Cebu City', lat: 10.3157, lng: 123.8854, region: 'Central Visayas' },
            { name: 'Davao City', lat: 7.0731, lng: 125.6128, region: 'Davao' },
            { name: 'Baguio City', lat: 16.4023, lng: 120.5960, region: 'CAR' },
            { name: 'Iloilo City', lat: 10.7202, lng: 122.5621, region: 'Western Visayas' },
            { name: 'Cagayan de Oro', lat: 8.4542, lng: 124.6319, region: 'Northern Mindanao' }
        ],
        REGIONS: [
            'NCR', 'CAR', 'Region I', 'Region II', 'Region III', 'Region IV-A',
            'Region IV-B', 'Region V', 'Region VI', 'Region VII', 'Region VIII',
            'Region IX', 'Region X', 'Region XI', 'Region XII', 'Region XIII', 'BARMM'
        ]
    },

    // Hazard Types and Classifications
    HAZARDS: {
        TYPES: {
            FLOOD: {
                icon: 'water',
                color: '#3b82f6',
                levels: ['Low', 'Moderate', 'High', 'Extreme']
            },
            LANDSLIDE: {
                icon: 'mountain',
                color: '#8b5cf6',
                levels: ['Low', 'Moderate', 'High', 'Very High']
            },
            WIND: {
                icon: 'wind',
                color: '#10b981',
                levels: ['Light', 'Moderate', 'Strong', 'Very Strong']
            },
            EARTHQUAKE: {
                icon: 'house-damage',
                color: '#f59e0b',
                levels: ['Weak', 'Light', 'Moderate', 'Strong', 'Very Strong']
            },
            FIRE: {
                icon: 'fire',
                color: '#dc2626',
                levels: ['Small', 'Medium', 'Large', 'Major']
            },
            STORM: {
                icon: 'hurricane',
                color: '#6366f1',
                levels: ['Tropical Depression', 'Tropical Storm', 'Typhoon', 'Super Typhoon']
            }
        },
        WARNING_LEVELS: {
            ADVISORY: {
                color: '#10b981',
                priority: 1,
                description: 'Be aware of potential hazards'
            },
            WATCH: {
                color: '#f59e0b',
                priority: 2,
                description: 'Be prepared for hazardous conditions'
            },
            WARNING: {
                color: '#dc2626',
                priority: 3,
                description: 'Take immediate action'
            }
        }
    },

    // UI Configuration
    UI: {
        THEME: {
            PRIMARY_COLOR: '#dc2626',
            SECONDARY_COLOR: '#64748b',
            SUCCESS_COLOR: '#10b981',
            WARNING_COLOR: '#f59e0b',
            ERROR_COLOR: '#ef4444',
            INFO_COLOR: '#3b82f6'
        },
        ANIMATIONS: {
            DURATION: 300,
            EASING: 'ease-in-out'
        },
        BREAKPOINTS: {
            MOBILE: 480,
            TABLET: 768,
            DESKTOP: 1024,
            LARGE: 1200
        }
    },

    // Data Validation Rules
    VALIDATION: {
        REPORT: {
            TITLE_MIN_LENGTH: 5,
            TITLE_MAX_LENGTH: 100,
            DESCRIPTION_MIN_LENGTH: 10,
            DESCRIPTION_MAX_LENGTH: 500,
            LOCATION_MIN_LENGTH: 5,
            LOCATION_MAX_LENGTH: 100
        },
        COORDINATES: {
            LAT_MIN: 4.5,
            LAT_MAX: 21.5,
            LNG_MIN: 116.0,
            LNG_MAX: 127.0
        }
    },

    // Emergency Contacts
    EMERGENCY_CONTACTS: {
        NATIONAL: {
            NDRRMC: '911',
            RED_CROSS: '143',
            COAST_GUARD: '(02) 8527-8481',
            FIRE_BUREAU: '(02) 8426-0219'
        },
        REGIONAL: {
            // Add regional contacts as needed
        }
    },

    // Development Settings
    DEV: {
        DEBUG_MODE: false,
        MOCK_DATA: true,
        LOG_LEVEL: 'info', // error, warn, info, debug
        API_TIMEOUT: 10000 // 10 seconds
    }
};

// Utility functions for configuration
const ConfigUtils = {
    // Get API endpoint with parameters
    getEndpoint: (service, endpoint, params = {}) => {
        let url = CONFIG.ENDPOINTS[service.toUpperCase()][endpoint.toUpperCase()];
        
        // Add query parameters
        if (Object.keys(params).length > 0) {
            const queryString = new URLSearchParams(params).toString();
            url += `?${queryString}`;
        }
        
        return url;
    },

    // Get API key for service
    getApiKey: (service) => {
        return CONFIG.API_KEYS[service.toUpperCase()];
    },

    // Check if coordinates are within Philippines
    isWithinPhilippines: (lat, lng) => {
        const bounds = CONFIG.PHILIPPINES.BOUNDS;
        return lat >= bounds.SOUTH && lat <= bounds.NORTH && 
               lng >= bounds.WEST && lng <= bounds.EAST;
    },

    // Get hazard configuration
    getHazardConfig: (type) => {
        return CONFIG.HAZARDS.TYPES[type.toUpperCase()];
    },

    // Validate report data
    validateReport: (report) => {
        const rules = CONFIG.VALIDATION.REPORT;
        const errors = [];

        if (report.title.length < rules.TITLE_MIN_LENGTH) {
            errors.push(`Title must be at least ${rules.TITLE_MIN_LENGTH} characters`);
        }
        if (report.title.length > rules.TITLE_MAX_LENGTH) {
            errors.push(`Title must not exceed ${rules.TITLE_MAX_LENGTH} characters`);
        }
        if (report.description.length < rules.DESCRIPTION_MIN_LENGTH) {
            errors.push(`Description must be at least ${rules.DESCRIPTION_MIN_LENGTH} characters`);
        }
        if (report.description.length > rules.DESCRIPTION_MAX_LENGTH) {
            errors.push(`Description must not exceed ${rules.DESCRIPTION_MAX_LENGTH} characters`);
        }

        return errors;
    }
};

// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, ConfigUtils };
}

// Make available globally
window.CONFIG = CONFIG;
window.ConfigUtils = ConfigUtils;
