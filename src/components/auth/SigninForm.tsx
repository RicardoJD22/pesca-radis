
import { Flex, TextField, Button } from '@radix-ui/themes';
import { EnvelopeClosedIcon, LockClosedIcon } from '@radix-ui/react-icons'
import {useForm, Controller} from 'react-hook-form'

function SigninForm() {
 
  const {control, handleSubmit} = useForm();

  return (
    <Flex direction="column" gap="2">
      <label htmlFor="email">Email</label>
      <TextField.Root>
        <TextField.Slot>
          
            
        </TextField.Slot>

     
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid var(--gray-7)",
          background: "var(--color-panel-solid)",
        }}
      >
        <EnvelopeClosedIcon height="16" width="16" />

        <input
          id="email"
          type="email"
          placeholder="email@domain.com"
          autoFocus
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontSize: "14px",
            color: "var(--gray-12)",
          }}
        />
        
      </div> 
      </TextField.Root>
      <Button>Sign In</Button>
      
    </Flex>
  )
}

export default SigninForm;
