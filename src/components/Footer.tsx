import { Box, Typography } from "@mui/material";

function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                py: 10,
                textAlign: "center",
            }}
        >
            <Typography >
                Панов Илья Б9123-09.03.04
            </Typography>
        </Box>
    );
}
export default Footer;