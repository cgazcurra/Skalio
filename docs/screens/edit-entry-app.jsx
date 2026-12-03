/* global React, EditEntry, DCSection, DCArtboard */

const App = () => (
  <DCSection
    id="edit-entry"
    title="Skalio · Edit entry"
    subtitle="Tap an entry in the Logbook to revise it — dark theme, Material 3"
  >
    <DCArtboard id="default" label="Default · pre-populated with note" width={412} height={892}>
      <EditEntry initialState="default" label="01 Edit entry · Default" />
    </DCArtboard>

    <DCArtboard id="no-note" label="No existing note" width={412} height={892}>
      <EditEntry initialState="no-note" label="02 Edit entry · No note" />
    </DCArtboard>

    <DCArtboard id="datepicker" label="Material 3 date picker open" width={412} height={892}>
      <EditEntry initialState="datepicker" label="03 Edit entry · Date picker" />
    </DCArtboard>

    <DCArtboard id="delete" label="Delete confirmation dialog" width={412} height={892}>
      <EditEntry initialState="delete" label="04 Edit entry · Delete confirm" />
    </DCArtboard>
  </DCSection>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
