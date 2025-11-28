import styles from './App.module.css'

export default function App() {
    const sendMessageToContent = async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        const resp = await chrome.tabs.sendMessage(
            tab.id!,
            {type: '[POPUP]_START_MARKING'}
        );

        console.log("=============> resp: ", resp);
    };

  return (
    <div className={styles.container}>
        <button className={styles.selectNavButton} onClick={sendMessageToContent}>
            Select Nav
        </button>
    </div>
  )
}
