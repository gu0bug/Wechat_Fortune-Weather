/**
 * @Author: Gu0 Qiang <gu0bug0@gmail.com>
 * @Date: 2025-01-14
 * @Description: weather.js
 */
const API_KEY = "your_api_key_here"; // 替换为实际密钥
const BASE_URL = "https://devapi.qweather.com/v7/weather/now";

function getWeather(latitude, longitude) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}`,
      method: 'GET',
      data: {
        location: `${longitude},${latitude}`,
        key: API_KEY,
      },
      success: (res) => {
        if (res.data && res.data.now) {
          resolve(res.data);
        } else {
          reject('天气信息获取失败');
        }
      },
      fail: reject,
    });
  });
}

module.exports = { getWeather };
