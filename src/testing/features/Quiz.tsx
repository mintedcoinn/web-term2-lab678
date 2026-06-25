import { Box, Button, Container, Typography } from '@mui/material';
import { quiz } from "../quizData";
import Matching from './Matching';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { addList, resetQuiz, setResults } from './quizSlice';
import { RootState } from '../../store';
import Footer from '../../components/Footer';

function Quiz() {

    const dispatch = useDispatch();

    const lists = useSelector((state: RootState) => state.lists.lists);
    const results = useSelector((state: RootState) => state.lists.results);

    const handleCheck = () => {
        const res = quiz.map((q, index) => {
            let correct = 0;

            q.tasks.forEach((task, i) => {
                if (lists[index]?.[i] === task.answer) {
                    correct++;
                }
            });

            return correct;
        });

        dispatch(setResults(res));
    };

    const handleRestart = () => {
        dispatch(resetQuiz());

        quiz.forEach((q, index) => {
            const answers = [...q.tasks]
                .map(item => item.answer)
                .sort(() => Math.random() - 0.5);

            dispatch(addList({ index, items: answers }));
        });
    };


    return (
        <Container maxWidth="md">
            {quiz.map((item, index) => (
                <Box key={item.id} component="section" sx={{ m: 2, p: 2 }}>
                    <Typography variant="h5" gutterBottom>
                        {index + 1}. {item.title}
                    </Typography>
                    <Matching index={index} tasks={item.tasks} />
                </Box>
            ))}
            <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
                <Button variant="contained" onClick={handleCheck}>Проверить</Button>
                <Button variant="contained" onClick={handleRestart}>Начать снова</Button>
            </Box>
            {results.length > 0 && (
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h5" gutterBottom>
                        Результаты тестирования
                    </Typography>

                    {results.map((count, index) => (
                        <Typography key={index}>
                            Задание {index + 1}: {count} из {quiz[index].tasks.length}
                        </Typography>
                    ))}
                </Box>
            )}
            <Footer/>
        </Container>
    );
}

export default Quiz