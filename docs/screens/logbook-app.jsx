/* global React, Logbook, LogbookEmpty, DCSection, DCArtboard */

const App = () => (
  <DCSection
    id="logbook"
    title="Skalio · Logbook"
    subtitle="Scrollable list of all weight entries — dark theme, Material 3"
  >
    <DCArtboard id="filled" label="Default · 47 entries" width={412} height={892}>
      <Logbook initialState="default" label="01 Logbook · Default" />
    </DCArtboard>

    <DCArtboard id="swiped" label="Swipe-to-delete revealed" width={412} height={892}>
      <Logbook initialState="swiped" label="02 Logbook · Swipe revealed" />
    </DCArtboard>

    <DCArtboard id="longpress" label="Long-press menu" width={412} height={892}>
      <Logbook initialState="pressed" label="03 Logbook · Long-press" />
    </DCArtboard>

    <DCArtboard id="empty" label="Empty state" width={412} height={892}>
      <LogbookEmpty label="04 Logbook · Empty" />
    </DCArtboard>
  </DCSection>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
