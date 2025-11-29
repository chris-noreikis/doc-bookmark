import {useEffect, useState} from 'react'
import styles from './App.module.css'

function App() {
    const [isMarking, setIsMarking] = useState(false)

    useEffect(() => {
        chrome.runtime.onMessage.addListener((request) => {
            if (request.type === '[POPUP]_START_MARKING') {
                setIsMarking(true);
            }
            return true;
        });
    }, []);

    useEffect(() => {
        if (!isMarking) {
            return;
        }

        function onMouseOver(e: MouseEvent) {
            if (e.target instanceof Element) {
                e.target.classList.add(styles.devMarkerHighlight)
                e.stopPropagation();
            }
        }

        function onMouseLeave(e: MouseEvent) {
            if (e.target instanceof Element) {
                e.target.classList.remove(styles.devMarkerHighlight)
            }
        }

        function onClick(e: MouseEvent) {
            setIsMarking(false);
            const target = e.target as HTMLElement;
            const chapters = Array.from(target.querySelectorAll('a')).map(node => node.textContent);
            chrome.runtime.sendMessage({
                action: '[CONTENT]_SAVE_CHAPTERS',
                chapters: chapters
            });
        }

        document.addEventListener('mouseover', onMouseOver);

        document.addEventListener('mouseout', onMouseLeave);

        document.addEventListener('click', onClick);

        return () => {
            document.removeEventListener('mouseenter', onMouseOver);
            document.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('click', onClick);
        }
    }, [isMarking]);

    return (
        <div className="popup-container">
        </div>
    )
}

export default App
