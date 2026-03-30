import * as React from 'react';
import { Theme, useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { Controller } from 'react-hook-form';
import { MenuItem, FormControl, InputLabel, FormHelperText } from "@mui/material"; 

const ITEM_HEIGHT = 48; 
const ITEM_PADDING_TOP = 8; 
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 3 + ITEM_PADDING_TOP, 
      width: 250, 
    },
  },
};


export default function MultipleSelect({ control, name, options, errors }) {

    const theme = useTheme();
    const [personName, setPersonName] = React.useState([]);
  
    const handleChange = (event) => {
      const {
        target: { value },
      } = event;
      setPersonName(
        typeof value === 'string' ? value.split(',') : value,
      );
    };


    return (
      <FormControl sx={{ m: 1, width: 300 }} error={!!errors[name]}>
        <InputLabel id={`${name}-label`}>{name}</InputLabel>
        <Controller
          name={name}
          control={control}
          defaultValue={[]}
          render={({ field: { onChange, value } }) => (
            <Select
            MenuProps={MenuProps}
              labelId={`${name}-label`}
              multiple
              value={personName} 
              onChange={handleChange}
              input={<OutlinedInput label={name} />}
              inputProps={{ 'aria-label': 'Without label' }}
            >
                  
              {options.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          )}
        />
        {errors[name] && <FormHelperText>{errors[name].message}</FormHelperText>}
      </FormControl>
    );
  }