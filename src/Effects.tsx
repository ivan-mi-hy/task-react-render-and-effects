import { useState, useEffect } from 'react';
import { subscribe, unsubscribe } from './resources/API';

function useSourceState(sourceId: string) {
    const [sourceState, setSourceState] = useState({ [sourceId]: -1 });
    const updateState = (payload: number) => {
        setSourceState({ ...sourceState, [sourceId]: payload });
    };
    useEffect(() => {
        subscribe(sourceId, updateState);
        return () => {
            unsubscribe(sourceId, updateState);
        };
    });

    return sourceState[sourceId] || -1;
}

export function Effects(props: { sourceId: string }) {
    const message = useSourceState(props.sourceId);
    return (
        <div>
            {props.sourceId}: {message}
        </div>
    );
}
