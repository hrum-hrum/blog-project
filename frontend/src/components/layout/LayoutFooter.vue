<script setup>
import { ref, onBeforeMount } from 'vue'
import LayoutContainer from './LayoutContainer.vue'
// const year = new Date().getFullYear()
const year = new Date().toLocaleDateString('ru-Ru', { year: 'numeric' })

const city = ref('')
const temp = ref(0)

onBeforeMount(() => {
  const headers = {
    // 'X-Yandex-Weather-Key': 'demo_yandex_weather_api_key_ca6d09349ba0',
    'X-Yandex-Weather-Key': import.meta.env.VITE_APP_YANDEX_WEATHER_KEY, //обязаны начинаться с VITE_, иначе не работает
  }

  fetch('https://api.weather.yandex.ru/v2/forecast?lat=56.139918&lon=47.247728', { headers })
    .then((response) => response.json())
    .then((json) => {
      //console.log(json)
      city.value = json.geo_object.locality.name
      temp.value = json.fact.temp
    })
})
</script>

<template>
  <LayoutContainer>
    <div class="flex justify-between py-8">
      <div>
        <p>Блог веб-разработчика</p>
        <p><a href="mailto:hrum-ka@ya.ru">hrum-ka@ya.ru</a></p>
      </div>
      <div class="text-right">
        <p>
          г. Чебоксары, <time :datetime="year">{{ year }}</time>
        </p>
        <p>Яндекс погода: {{ city }}, t&deg; {{ temp }}</p>
      </div>
    </div>
  </LayoutContainer>
</template>
