/* global React, ReactDOM, Support, ThankYou, DCSection, DCArtboard */

const App = () => (
  <>
    <DCSection
      id="support"
      title="Skalio · Support"
      subtitle="Tip jar — accessed from Settings → Support Skalio. Voluntary, never a paywall."
    >
      <DCArtboard id="default" label="01 · Default (nothing selected)" width={412} height={892}>
        <Support label="01 Support · Default" />
      </DCArtboard>

      <DCArtboard id="coffee" label="02 · Coffee selected" width={412} height={892}>
        <Support label="02 Support · Coffee" selected="coffee" />
      </DCArtboard>

      <DCArtboard id="pizza" label="03 · Pizza selected" width={412} height={892}>
        <Support label="03 Support · Pizza" selected="pizza" />
      </DCArtboard>

      <DCArtboard id="celebrate" label="04 · Celebrate selected" width={412} height={892}>
        <Support label="04 Support · Celebrate" selected="celebrate" />
      </DCArtboard>
    </DCSection>

    <DCSection
      id="thanks"
      title="After purchase"
      subtitle="Warm confirmation state — animated heart, no upsell"
    >
      <DCArtboard id="thanks-coffee" label="05 · Thank you (Coffee)" width={412} height={892}>
        <ThankYou label="05 Thank you · Coffee" amount="1.99" tipName="Coffee" tipEmoji="☕" />
      </DCArtboard>

      <DCArtboard id="thanks-pizza" label="06 · Thank you (Pizza)" width={412} height={892}>
        <ThankYou label="06 Thank you · Pizza" amount="4.99" tipName="Pizza" tipEmoji="🍕" />
      </DCArtboard>

      <DCArtboard id="thanks-celebrate" label="07 · Thank you (Celebrate)" width={412} height={892}>
        <ThankYou label="07 Thank you · Celebrate" amount="9.99" tipName="Celebrate" tipEmoji="🎉" />
      </DCArtboard>
    </DCSection>
  </>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
