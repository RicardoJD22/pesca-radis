"use client"
import { Flex, Button } from '@radix-ui/themes';
import { EnvelopeClosedIcon, PersonIcon, LockClosedIcon } from '@radix-ui/react-icons'

function SignUpForm() {
  return (
    <Flex direction="column" gap="3">

      {/* Username */}
      <label htmlFor="username">Username</label>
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
        <PersonIcon height="16" width="16" />

        <input
          id="username"
          type="text"
          placeholder="Enter your username"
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

      {/* Full Name */}
      <label htmlFor="name">Name</label>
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
        <PersonIcon height="16" width="16" />

        <input
          id="name"
          type="text"
          placeholder="Write your full name"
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

      {/* Email */}
      <label htmlFor="email">Email</label>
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

      {/* Password */}
      <label htmlFor="password">Password</label>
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
        <LockClosedIcon height="16" width="16" />

        <input
          id="password"
          type="password"
          placeholder="••••••••"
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

      <Button>Sign Up</Button>
    </Flex>
  )
}

export default SignUpForm;
