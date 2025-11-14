# Alerto - Disaster Monitoring & Early Warning System

A comprehensive web-based platform for disaster monitoring, community reporting, and early warning systems designed for LGUs, government officials, and communities in the Philippines.

## Features

### 🌐 Real-Time Weather Monitoring
- Current weather conditions and 7-day forecasts
- Integration with OpenWeather API
- Weather radar and satellite imagery
- Temperature, humidity, wind speed tracking

### 🌪️ Storm Tracking & Prediction
- Typhoon path visualization using NOAA/JTWC data
- 48h, 72h, 120h, and 168h forecast cones
- Storm intensity and movement tracking
- Early warning alerts for affected areas

### 📱 Community Report Verification
- AI-powered image and text verification using CLIP and DistilBERT
- Location validation with OpenStreetMap
- Weather consistency checking
- Spam and fake report detection

### 🚨 Early Warning System
- Multi-level alert system (Advisory, Watch, Warning)
- Automated notifications for high-risk areas
- Emergency broadcast capabilities
- Class suspension recommendations

### 🏛️ LGU Command Center
- Real-time dashboard for local officials
- Resource management and tracking
- Evacuation center monitoring
- Emergency response team coordination

### 🗺️ Interactive Mapping
- Real-time hazard visualization
- Satellite imagery overlay
- Community report locations
- Risk zone mapping

## Technology Stack

### Frontend
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript ES6+** - Interactive functionality
- **Leaflet.js** - Interactive mapping
- **Font Awesome** - Icons and visual elements

### APIs & Data Sources
- **OpenWeather API** - Weather data and forecasts
- **NOAA/JTWC** - Storm tracking data
- **PAGASA** - Local Philippine weather data
- **OpenStreetMap Nominatim** - Geocoding and location validation
- **NASA GIBS** - Satellite imagery
- **GDACS** - Global disaster alerts
- **PHIVOLCS** - Earthquake data
- **Hugging Face** - AI models (CLIP, DistilBERT)

## Installation

1. **Clone or download the project files**
   ```
   - index.html
   - styles.css
   - script.js
   - README.md
   ```

2. **Open index.html in a web browser**
   - No server setup required for basic functionality
   - For full API integration, see configuration section below

3. **For development server (optional)**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

## API Configuration

### OpenWeather API
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Replace `YOUR_OPENWEATHER_API_KEY` in script.js

```javascript
const API_KEY = 'your_actual_api_key_here';
```

### Hugging Face Integration
1. Sign up at [Hugging Face](https://huggingface.co/)
2. Get your API token
3. Configure CLIP and DistilBERT endpoints

```javascript
const HF_API_TOKEN = 'your_hugging_face_token';
const CLIP_ENDPOINT = 'https://api-inference.huggingface.co/models/openai/clip-vit-base-patch32';
const DISTILBERT_ENDPOINT = 'https://api-inference.huggingface.co/models/distilbert-base-uncased';
```

### Additional APIs (All Free)
- **NOAA Data**: No API key required
- **PAGASA Data**: Web scraping of public data
- **OpenStreetMap**: No API key required
- **NASA GIBS**: No API key required
- **GDACS**: No API key required
- **PHIVOLCS**: No API key required

## Project Structure

```
Alerto Landing Page/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Usage Guide

### For Community Users
1. **View Current Conditions**: Check weather and hazard status on the dashboard
2. **Submit Reports**: Click "Submit Report" to report local conditions
3. **Check Alerts**: Monitor active warnings and advisories

### For LGU Officials
1. **Access LGU Portal**: Navigate to the LGU Portal section
2. **Monitor Resources**: Track evacuation centers and response teams
3. **Export Reports**: Generate reports for documentation
4. **Broadcast Alerts**: Send emergency notifications

### Navigation
- **Dashboard**: Overview of current conditions and alerts
- **Community Reports**: View and filter submitted reports
- **Early Warnings**: Monitor alert levels and forecasts
- **LGU Portal**: Command center for local officials

## Features in Detail

### Report Verification System
The system uses AI to verify community reports:

1. **Image Analysis**: CLIP model checks if images match report descriptions
2. **Text Classification**: DistilBERT detects spam and categorizes reports
3. **Weather Consistency**: Cross-references reports with actual weather data
4. **Location Validation**: Verifies locations exist and are within the Philippines

### Storm Tracking
Real-time typhoon monitoring includes:

- Current storm position and intensity
- Predicted path with confidence cones
- Timeline of expected landfall
- Wind speed and pressure data
- Affected area calculations

### Early Warning Levels
- **Advisory (Green)**: Minor weather inconveniences expected
- **Watch (Yellow)**: Hazardous conditions possible within 24-48 hours
- **Warning (Red)**: Dangerous conditions imminent or occurring

## Customization

### Adding New Report Types
```javascript
// In script.js, update the getReportIcon function
getReportIcon(type) {
    const icons = {
        flood: 'water',
        wind: 'wind',
        landslide: 'mountain',
        earthquake: 'house-damage',
        fire: 'fire',
        newtype: 'new-icon'  // Add new types here
    };
    return icons[type] || 'exclamation-triangle';
}
```

### Styling Modifications
- Edit `styles.css` to change colors, fonts, and layouts
- CSS variables are used for consistent theming
- Responsive design works on mobile and desktop

### Adding New Data Sources
```javascript
// Create new API integration class
class NewDataSource {
    static async getData() {
        // Implementation here
    }
}
```

## Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## Performance Optimization

- Images are optimized for web delivery
- CSS and JavaScript are minified for production
- API calls are cached to reduce server load
- Lazy loading for non-critical components

## Security Considerations

- API keys should be stored securely (environment variables)
- Input validation on all form submissions
- HTTPS required for production deployment
- Content Security Policy headers recommended

## Deployment

### Static Hosting (Recommended)
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **GitHub Pages**: Free hosting for public repos

### Server Deployment
- Any web server (Apache, Nginx, IIS)
- CDN integration for global performance
- SSL certificate required

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation wiki

## Roadmap

### Phase 1 (Current)
- ✅ Basic dashboard and reporting
- ✅ Weather integration
- ✅ Map visualization

### Phase 2 (Planned)
- 🔄 Real-time AI verification
- 🔄 Mobile app development
- 🔄 SMS alert system

### Phase 3 (Future)
- 📋 Machine learning predictions
- 📋 IoT sensor integration
- 📋 Multi-language support

## Acknowledgments

- **PAGASA** for weather data
- **NOAA/JTWC** for storm tracking
- **OpenStreetMap** community
- **Hugging Face** for AI models
- **Leaflet** mapping library

---

**Alerto** - Protecting communities through technology and early warning systems.
