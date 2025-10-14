import { Grid2 } from "@mui/material";
import ActivityList from "./ActivityList";


export default function ActivityDashboard() {

    return (
        <Grid2 container>
            <Grid2 size={7} sx={{ pr: 2 }}>
                <ActivityList/>
            </Grid2>
            <Grid2 size={5}>
                Activities Filter Goes There
            </Grid2>
        </Grid2>
    )
}
