


import styles from './Alert.modules.css'

type AlertProps = {
  message: string
}

export default function Alert({ message }: AlertProps) {
  return (
    <p className={styles.alert}>
      {message}
    </p>
  )
}
