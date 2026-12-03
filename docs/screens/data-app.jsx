/* global React, DataScreen, DCSection, DCArtboard */

const App = () => (
  <DCSection
    id="data"
    title="Skalio · Data management"
    subtitle="Accessed from Settings → Data. Health Connect sync + CSV import. Material 3, dark theme."
  >
    <DCArtboard id="default" label="Default · Connected, with prior import" width={412} height={892}>
      <DataScreen label="01 Data · Default" healthState="connected" hasLastImport />
    </DCArtboard>

    <DCArtboard id="disconnected" label="Health Connect — Not connected" width={412} height={892}>
      <DataScreen label="02 Data · Health not connected" healthState="disconnected" hasLastImport={false} />
    </DCArtboard>

    <DCArtboard id="preview" label="CSV file preview sheet" width={412} height={892}>
      <DataScreen label="03 Data · CSV preview" overlay="preview" />
    </DCArtboard>

    <DCArtboard id="importing" label="Import in progress" width={412} height={892}>
      <DataScreen label="04 Data · Importing" overlay="importing" />
    </DCArtboard>

    <DCArtboard id="success" label="Import complete · snackbar" width={412} height={892}>
      <DataScreen label="05 Data · Import success" showSnackbar />
    </DCArtboard>
  </DCSection>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
