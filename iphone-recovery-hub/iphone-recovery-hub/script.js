const guides = {
  activation: {
    title: "Previous owner's Apple Account appears",
    intro: "This is Activation Lock. It is tied to the Apple Account associated with the device.",
    steps: [
      "Contact the person who gave you the iPhone and ask them to remove the device from their Apple Account using Find My or iCloud device management.",
      "If they are with you, they can enter their Apple Account details on the device themselves. Do not ask them to share their password with you.",
      "If the previous owner cannot be reached, contact Apple Support and ask about an Activation Lock request. Have the original proof of purchase ready.",
      "After the lock is removed, connect to Wi-Fi and complete setup. Then insert your SIM and test cellular service."
    ],
    warning: "Do not pay websites promising a permanent iCloud bypass. This page cannot remove Activation Lock."
  },
  hello: {
    title: "Hello screen or activation error",
    intro: "The Hello screen is the normal first step of setup. If activation fails, check the connection and Apple's service status.",
    steps: [
      "Connect to a reliable Wi-Fi network and try activation again.",
      "Restart the iPhone and retry. If possible, try another Wi-Fi network.",
      "If the problem continues, connect the iPhone to a Mac or PC and use Finder or Apple Devices/iTunes to update or restore iOS.",
      "A restore does not remove Activation Lock. If the previous owner's account is requested, the owner or Apple must resolve it."
    ]
  },
  wifi: {
    title: "Wi-Fi connection troubleshooting",
    intro: "Try these steps once the iPhone is available for setup.",
    steps: [
      "Confirm another device can connect to the same Wi-Fi network.",
      "Restart the router and the iPhone.",
      "Try a different Wi-Fi network or a personal hotspot.",
      "If the iPhone is activated but still cannot connect, use Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings."
    ]
  },
  cellular: {
    title: "SIM card or No Service",
    intro: "Cellular troubleshooting is possible after the phone can complete activation.",
    steps: [
      "Check that the SIM is active and correctly inserted. Try the SIM in another compatible phone.",
      "Check whether the iPhone is carrier-locked. Contact the carrier that originally locked it; only that carrier can authorize an unlock.",
      "After setup, open Settings > General > About and wait for any carrier settings update prompt.",
      "If it still shows No Service, contact the carrier and Apple Support for diagnostics."
    ]
  }
};

const result = document.querySelector("#result");
document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    const guide = guides[button.dataset.topic];
    result.innerHTML = `
      <p class="eyebrow">YOUR GUIDE</p>
      <h3>${guide.title}</h3>
      <p>${guide.intro}</p>
      <ol>${guide.steps.map(step => `<li>${step}</li>`).join("")}</ol>
      ${guide.warning ? `<p><strong>Note:</strong> ${guide.warning}</p>` : ""}
    `;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
