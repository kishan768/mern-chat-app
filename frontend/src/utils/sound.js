const messageSound = new Audio("/sounds/notification.mp3");

export const playMessageSound = () => {
  messageSound.currentTime = 0;
  messageSound.play().catch((error) => {
    console.log("Unable to play sound: ", error);
  });
};
