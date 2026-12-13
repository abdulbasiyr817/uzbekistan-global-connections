/* =====================================
   UZBEKISTAN GLOBAL CONNECTIONS
   Doughnut Chart
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  const chartCanvas = document.getElementById("tradeChart");

  if (!chartCanvas) return;

  if (typeof Chart === "undefined") {
    console.error("Chart.js library was not loaded.");
    return;
  }

  new Chart(chartCanvas, {
    type: "doughnut",

    data: {
      labels: ["Exports", "Imports"],

      datasets: [{
        data: [33.8, 47.4],
        backgroundColor: [
          "#205b85",
          "#d5a64b"
        ],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 8
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: "68%",

      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 20,
            usePointStyle: true,
            font: {
              size: 13
            }
          }
        },

        tooltip: {
          callbacks: {
            label: function (context) {
              return context.label + ": $" +
                context.parsed.toFixed(1) + " billion";
            }
          }
        }
      }
    }
  });

});
