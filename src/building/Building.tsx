import Navbar from "../components/Navbar";
import structures from "../data";
import { Box, Container, styled, Typography } from "@mui/material";
import { useParams, Link } from 'react-router-dom';
interface ComponentProps {
    id: number
}

const StyledTypography = styled(Typography)(({ theme }) => ({
    color: "text.secondary",
    textAlign: "justify",
    marginBottom: "10px",
    flex: "1"
}))

function Building() {
    const { id } = useParams();
    const building = structures[Number(id)]
    const title = building.title

    return (
        <>
            <Navbar active="1" />
            <Container maxWidth="xl">
                <Link to="/">
                    <Typography variant="overline" >
                        ГЛАВНАЯ
                    </Typography>
                </Link>
                <Typography variant="overline">{">"} {title}</Typography>

                <Box component={"section"} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <Typography variant="h5">
                        {title}
                    </Typography>
                    <Box
                        component="img"
                        alt={building.title}
                        src={building.img}
                        sx={{
                            width: 500,
                            height: "auto",
                        }}
                    />

                </Box >
                <Box component={"section"} sx={{
                    display: "flex",
                    gap: {
                        xs: 0,
                        md: 10
                    },
                    flexDirection: {
                        xs: "column",
                        md: "row",
                    }
                }}>
                    <StyledTypography>
                        {building.description[0]}
                    </StyledTypography>
                    <StyledTypography>
                        {building.description[1]}
                    </StyledTypography>
                </Box>
            </Container >
        </>
    )
}

export default Building;