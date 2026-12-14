// RioDamus dashboard foundation. Live data and prediction logic will be added after a provider is selected.
fetch("/api/status")
  .then((response) => response.json())
  .then((status) => {
    document.documentElement.dataset.apiStatus = status.status;
  })
  .catch(() => {
    document.documentElement.dataset.apiStatus = "offline";
  });
