import styles from './App.module.css'
import {useEffect, useState} from "react";
import {createChromeStorageStateHookLocal} from "use-chrome-storage";
import {produce} from "immer";

type Bookmark = {
    name: string;
    chapters: { name: string; read: boolean }[];
    expanded: boolean;
}

const useBookmarks = createChromeStorageStateHookLocal<Bookmark[]>('bookmarks', []);

export default function App() {
    const [bookmarks, setBookmarks] = useBookmarks();
    const [chapters, setChapters] = useState<string[]>([]);
    const [name, setName] = useState<string>('');
    const [isAdding, setIsAdding] = useState(false);
    const sendMessageToContent = async () => {
        const [tab] = await chrome.tabs.query({active: true, currentWindow: true});

        await chrome.tabs.sendMessage(
            tab.id!,
            {type: '[POPUP]_START_MARKING'}
        );
    };

    console.log("=============> \"hi\": ", "hi");


    useEffect(() => {
        chrome.runtime.onMessage.addListener((request) => {
            setChapters(request.chapters);
            if (request.action === '[CONTENT]_SAVE_CHAPTERS') {
                setChapters(request.chapters);
            }
        })
    }, []);

    function saveBookmarks() {
        setBookmarks([
            ...bookmarks,
            {
                name: name,
                chapters: chapters.map(x => ({name: x, read: false})),
                expanded: false
            }
        ]);
        setName('');
        setChapters([]);
        setIsAdding(false);
    }

    function deleteBookmark(bookmark: Bookmark) {
        setBookmarks(bookmarks.filter(b => b.name !== bookmark.name));
    }

    function toggleExpanded(bookmark: Bookmark) {
        setBookmarks(
            produce(bookmarks, (draft) => {
                const index = bookmarks.findIndex(b => b.name === bookmark?.name);
                if (index !== -1) {
                    draft[index].expanded = !bookmark.expanded;
                }
            })
        )
    }

    function toggleChapter(bookmark: Bookmark, chapter: { name: string; read: boolean; }) {
        setBookmarks(
            produce(bookmarks, (draft) => {
                const bookmarkIndex = bookmarks.findIndex(b => b.name === bookmark?.name);
                if (bookmarkIndex !== -1) {
                    const chapterIndex = bookmark.chapters.findIndex(c => c.name === chapter.name);
                    console.log("=============> chapter: ", chapter);
                    console.log("=============> chapterIndex: ", chapterIndex);
                    if (chapterIndex !== -1) {
                        draft[bookmarkIndex].chapters[chapterIndex].read = !chapter.read;
                    }
                }

            })
        )
    }

    return (
        <div className={styles.container}>
            {
                bookmarks.map((bookmark, i) => (
                    <div key={i}>
                        <h1 onClick={() => toggleExpanded(bookmark)}>{bookmark.name}</h1>
                        <button onClick={() => deleteBookmark(bookmark)}>Delete</button>
                        {
                            bookmark.expanded && (
                                <ol>
                                    {bookmark.chapters.map((chapter, i) => (
                                        <li key={i}>
                                            <div className={styles.chapterRow}>
                                                <input type={'checkbox'} onChange={() => toggleChapter(bookmark, chapter)} checked={chapter.read}/>
                                                <div>
                                                    {chapter.name}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            )
                        }
                    </div>
                ))
            }
            {
                isAdding ? (
                    <div>
                        <input placeholder={'Bookmark Name'} value={name}
                               onChange={e => setName(e.target.value)}></input>
                        <h2>
                            Chapters
                        </h2>
                        <ol>
                            {chapters.map((bookmark, i) => <li key={i}>{bookmark}</li>)}
                        </ol>
                        <button className={styles.button} onClick={sendMessageToContent}>
                            Select Nav
                        </button>
                        <button onClick={saveBookmarks}>Save</button>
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
