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
            console.log("=============> e.target 1: ", e.target);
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
            console.log("=============> e.target 2: ", e.target);
            e.stopPropagation();
            chrome.runtime.sendMessage({
                action: 'saveData',
                data: {url: location.href, time: Date.now()}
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
