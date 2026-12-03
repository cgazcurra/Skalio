/* global React, Settings, DCSection, DCArtboard */

const App = () => (
  <DCSection
    id="settings"
    title="Skalio · Settings"
    subtitle="Main settings screen — Material 3, dark theme"
  >
    <DCArtboard id="default" label="Default · Health Connect connected" width={412} height={892}>
      <Settings label="01 Settings · Default" healthState="connected" />
    </DCArtboard>

    <DCArtboard id="disconnected" label="Health Connect — Not connected" width={412} height={892}>
      <Settings label="02 Settings · Health disconnected" healthState="disconnected" />
    </DCArtboard>

    <DCArtboard id="goal-sheet" label="Goal selector bottom sheet" width={412} height={892}>
      <Settings label="03 Settings · Goal sheet" overlay="goal" />
    </DCArtboard>

    <DCArtboard id="theme-sheet" label="Theme selector bottom sheet" width={412} height={892}>
      <Settings label="04 Settings · Theme sheet" overlay="theme" />
    </DCArtboard>

    <DCArtboard id="logout" label="Log out confirmation dialog" width={412} height={892}>
      <Settings label="05 Settings · Log out confirm" overlay="logout" />
    </DCArtboard>
  </DCSection>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
