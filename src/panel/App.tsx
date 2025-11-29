import styles from './App.module.css'
import {useEffect, useState} from "react";

type Bookmark = {
    name: string;
    chapters: string[];
    read: boolean;
}

export default function App() {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
    const [chapters, setChapters] = useState<string[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const sendMessageToContent = async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        await chrome.tabs.sendMessage(
            tab.id!,
            {type: '[POPUP]_START_MARKING'}
        );
    };


    useEffect(() => {
        chrome.runtime.onMessage.addListener((request) => {
            setChapters(request.chapters);
            if (request.action === '[CONTENT]_SAVE_CHAPTERS') {
                setChapters(request.chapters);
            }
        })
    }, []);

  return (
    <div className={styles.container}>
        {
            isAdding ? (
                <div>
                    <input placeholder={'Bookmark Name'}></input>
                    <div>
                        Chapters
                    </div>
                    <div>
                        {chapters.map((bookmark) => (bookmark))}
                    </div>
                    <button className={styles.button} onClick={sendMessageToContent}>
                        Select Nav
                    </button>
                    <button>Save</button>
                    <button onClick={() => setIsAdding(false)}>Cancel</button>
                </div>
            ) : (
                <button className={styles.button} onClick={() => setIsAdding(true)}>
                    Add Bookmark
                </button>
            )
        }
    </div>
  )
}
