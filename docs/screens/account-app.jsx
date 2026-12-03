/* global React, ReactDOM, Account, DCSection, DCArtboard */

const AccountApp = () => (
  <DCSection
    id="account"
    title="Skalio · Account"
    subtitle="Accessed from Settings → Account · Material 3, dark theme"
  >
    <DCArtboard id="default" label="Default · signed in" width={412} height={892}>
      <Account label="01 Account · Default" />
    </DCArtboard>

    <DCArtboard id="delete-sheet" label="Delete account · confirmation sheet" width={412} height={892}>
      <Account label="02 Account · Delete confirm" overlay="delete" />
    </DCArtboard>
  </DCSection>
);

ReactDOM.createRoot(document.getElementById('root')).render(<AccountApp />);
