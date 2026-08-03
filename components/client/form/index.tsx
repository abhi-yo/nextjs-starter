import React from "react"

type Props = React.ComponentProps<"form"> & { children?: React.ReactNode }

export function Form(props: Props) {
  const { children, ...rest } = props
  return <form {...rest}>{children}</form>
}

export default Form
