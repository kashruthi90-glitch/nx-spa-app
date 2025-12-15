import { JSX, useState, useEffect } from 'react';
import styles from './tab.module.scss';

type TabData = {
    id: string,
    title: string,
    TabComponent: () => JSX.Element
}

type Props = {
    tabDetails: TabData[]
}

export function Tab(props: Props) {
    const { tabDetails } = props;
    const [selectedTab, setSelectedTab] = useState(0);
    const [focusedTab, setFocusedTab] = useState(selectedTab);

    useEffect(() => {
        function handleKeyboardEvt(evt: KeyboardEvent) {
            const key = evt.key;

            switch(key) {
                case 'ArrowRight': {
                    setFocusedTab((st) => {
                        if (st === tabDetails.length - 1) {
                            return 0;
                        } else {
                            return st + 1;
                        }
                    });
                    break;
                }
                case 'ArrowLeft': {
                    setFocusedTab((st) => {
                        if (st === 0) {
                            return tabDetails.length - 1;
                        } else {
                            return st - 1;
                        }
                    });
                    break;
                }
                case 'Enter': {
                    setFocusedTab((st) => {
                        setSelectedTab(st);
                        return st;
                    });
                    
                    break;
                }
                default: 
                    break;
            }
        }

        document.addEventListener('keydown', handleKeyboardEvt);

        return () => document.removeEventListener('keydown', handleKeyboardEvt);
    }, []);

    function handleTabChange(index: number) {
        setSelectedTab(index);
        setFocusedTab(index);
    }

    const TabComponentToRender = tabDetails[selectedTab].TabComponent;

    return (
        <div className={styles['tab']} role="tab">
            <div className={styles['tab-items-container']} role="tablist">
                {tabDetails.map((tabData, i) => (
                    <button 
                        role="tab"
                        onClick={() => {handleTabChange(i)}}
                        className={`${focusedTab === i ? styles['highlight-tab'] : ''} ${styles['tab-item']}`}
                        aria-selected={selectedTab === i}
                    > { tabData.title} </button>
                ))}
            </div>
            <div className={styles['tab-content']} role="tabpanel">
                <TabComponentToRender />
            </div>
        </div>
    );
}

export default Tab;