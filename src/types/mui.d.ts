import { Components } from '@mui/material/styles';

declare module '@mui/material/styles' {
    interface Components {
        // Add MuiTextareaAutosize component using InputBase shape
        MuiTextareaAutosize?: Components['MuiInputBase'];
    }
}
