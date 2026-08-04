Drop a file named one of the following here to have it load automatically
on app start (no upload click needed):

  transactions.csv
  transactions.xlsx
  dataset.csv
  dataset.xlsx

Expected columns (case/spacing-insensitive):
  step, type, amount, nameOrig, oldbalanceOrg, newbalanceOrig,
  nameDest, oldbalanceDest, newbalanceDest, isFraud, isFlaggedFraud

You can also just click "Upload .xlsx / .csv" in the top bar at any time —
parsing happens fully in the browser, nothing is sent to a server.
