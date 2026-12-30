import { useState, useEffect } from 'react';

export function useTypewriter(words, typingSpeed = 150, deletingSpeed = 100, pauseDuration = 2000) {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timer;
        const activeWord = words[currentWordIndex];

        if (!isDeleting && currentText === activeWord) {
            // Pause at the end of the full word
            timer = setTimeout(() => setIsDeleting(true), pauseDuration);
        } else if (isDeleting && currentText === '') {
            // Move to the next word once erased
            timer = setTimeout(() => {
                setIsDeleting(false);
                setCurrentWordIndex((prev) => (prev + 1) % words.length);
            }, 250);
        } else {
            // Handle the character increment or decrement
            const nextText = isDeleting
                ? activeWord.substring(0, currentText.length - 1)
                : activeWord.substring(0, currentText.length + 1);

            timer = setTimeout(() => {
                setCurrentText(nextText);
            }, isDeleting ? deletingSpeed : typingSpeed);
        }

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

    return currentText;
}