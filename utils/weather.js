const API_KEY = "795a2afe56a54c09963b38c4400361d5"; // 替换为实际密钥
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
