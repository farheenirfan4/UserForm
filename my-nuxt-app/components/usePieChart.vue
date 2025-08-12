<script setup lang="ts">
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement, // required for Pie/Doughnut
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const chartData = {
  labels: ['Team 1', 'Team 2', 'Team 3'],
  datasets: [
    {
      label: 'Users Per Team',
      backgroundColor: ['#fae1df', '#9c89b8', '#fbf8cc'],
      data: [10, 15, 5],
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
}
</script>


<template>
  <div style="height: 300px;">
    <Pie :data="chartData" :options="chartOptions" />
  </div>
</template>