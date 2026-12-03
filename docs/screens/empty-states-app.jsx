/* global React, ReactDOM, DashboardEmpty, GraphEmpty, LogbookEmptyV2, DCSection, DCArtboard */

const App = () => (
  <DCSection
    id="empty-states"
    title="Skalio · Empty states"
    subtitle="Brand-new user has signed up but hasn't logged enough data yet. Encouraging, anticipatory, never error-like. Dot-trend motif carries through all three."
  >
    <DCArtboard id="dashboard-empty" label="01 · Dashboard — your trend starts here" width={412} height={892}>
      <DashboardEmpty label="01 Dashboard · Empty" />
    </DCArtboard>

    <DCArtboard id="graph-empty" label="02 · Graph — not enough data yet" width={412} height={892}>
      <GraphEmpty label="02 Graph · Empty" />
    </DCArtboard>

    <DCArtboard id="logbook-empty" label="03 · Logbook — no entries yet" width={412} height={892}>
      <LogbookEmptyV2 label="03 Logbook · Empty" />
    </DCArtboard>
  </DCSection>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
