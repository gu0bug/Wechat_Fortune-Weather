/**
 * @Author: Gu0 Qiang <gu0bug0@gmail.com>
 * @Date: 2025-02-05
 * @Description: index.js
 */
Page({
  data: {
    imagePath: '',
    airQuality: {
      aqi: null,
      catagory: null,
    },
    loading: false,
  },onLoad() {
  },
  startFortune() {
    wx.navigateTo({
      url: '/pages/fortune/fortune'
    });
  }
});

/*
Page({
  data: {
    userLocation: null,
    locationID: null,
    cityInput: '',
    weather: {
      city: '',
      temperature: null,
      icon: null,
      feelsLike: null,
      text: null,
      humidity: null,
      windSpeed: null,
    },
    imagePath: '',
    airQuality: {
      aqi: null,
      catagory: null,
    },
    qweatherApiKey: 'your_api_key_here',
    loading: true,
  },

  onLoad() {
    // this.requestLocation();
  },

  requestLocation() {

    const that = this;
    wx.getSetting({
      success(res) {
        if (!res.authSetting['scope.userLocation']) {
          wx.authorize({
            scope: 'scope.userLocation',
            success() {
              that.getCurrentLocation();
            },
            fail() {
              // 用户拒绝授权，默认请求上海天气
              that.fetchWeatherForDefaultCity();
            }
          });
        } else {
          that.getCurrentLocation();
        }
      }
    });

  },

  getCurrentLocation() {

    const that = this;
    wx.getLocation({
      type: 'wgs84',
      success(res) {
        const { latitude, longitude } = res;
        that.getLocationByCoordinates(latitude, longitude);
      },
      fail() {
        // 获取位置失败，默认请求上海天气
        that.fetchWeatherForDefaultCity();
      }
    });
    
  },

  getLocationByCoordinates(latitude, longitude) {
    const that = this;
    const apiKey = this.data.qweatherApiKey;
    const locationUrl = `https://geoapi.qweather.com/v2/city/lookup?location=${longitude},${latitude}&key=${apiKey}&number=1`;

    wx.request({
      url: locationUrl,
      method: 'GET',
      success(res) {
        if (res.data.code === '200' && res.data.location.length > 0) {
          const location = res.data.location[0];
          that.setData({
            locationID: location.id,
            'weather.city': location.name
          });
          that.fetchWeatherData(location.id, location.name);
        } else {
          that.fetchWeatherForDefaultCity();
        }
      },
      fail() {
        that.fetchWeatherForDefaultCity();
      }
    });
  },

  fetchWeatherForDefaultCity() {
    // 默认请求上海天气
    const defaultLocationId = '101020100'; // 上海的locationID
    const defaultCityName = '上海';
    this.fetchWeatherData(defaultLocationId, defaultCityName);
  },

  fetchWeatherData(locationID, cityName) {
    const that = this;
    const apiKey = this.data.qweatherApiKey;
    const weatherUrl = `https://devapi.qweather.com/v7/weather/now?location=${locationID}&key=${apiKey}`;
    const airQualityUrl = `https://devapi.qweather.com/v7/air/now?location=${locationID}&key=${apiKey}`;

    // 获取天气数据
    wx.request({
      url: weatherUrl,
      method: 'GET',
      success(res) {
        if (res.data.code === '200') {
          const weatherData = res.data.now;
          that.setData({
            weather: {
              city: cityName,
              temperature: weatherData.temp,
              icon: weatherData.icon,
              feelsLike: weatherData.feelsLike,
              text: weatherData.text,
              humidity: weatherData.humidity,
              windSpeed: weatherData.windSpeed,
            }
          });

          const imageUrl = `https://icons.qweather.com/assets/icons/${weatherData.icon}.svg`

          // 下载天气icon
          wx.downloadFile({
            url: imageUrl,
            success: (res) => {
              if (res.statusCode === 200) {                
                console.log('图片地址：',res.tempFilePath);
                that.setData({
                  imagePath: res.tempFilePath // 将临时文件路径设置到数据绑定
                });
              }
            },
            fail: function (err) {
              console.error('下载失败:', err);
            },
            complete: () => {
              that.setData({ loading: false });
            }
          });
        } else {
          wx.showToast({
            title: '获取天气数据失败',
            icon: 'none'
          });
          that.setData({ loading: false });
        }
      },
      fail() {
        wx.showToast({
          title: '请求天气数据失败',
          icon: 'none'
        });
        that.setData({ loading: false });
      }
    });

    // 获取空气质量数据
    wx.request({
      url: airQualityUrl,
      method: 'GET',
      success(res) {
        if (res.data.code === '200') {
          const airData = res.data.now;
          that.setData({
            airQuality: {
              aqi: airData.aqi,
              catagory: airData.category
            }
          });
        } else {
          wx.showToast({
            title: '获取空气质量数据失败',
            icon: 'none'
          });
        }
      },
      fail() {
        wx.showToast({
          title: '请求空气质量数据失败',
          icon: 'none'
        });
      }
    });
  },

  startFortune() {
    wx.navigateTo({
      url: '/pages/fortune/fortune'
    });
  }
});
*/