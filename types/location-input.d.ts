interface LocationInputProps {
  value: string
  onChange: (value: string) => void
  onLocationSelect: (address: string, latitude: number, longitude: number) => void
  placeholder?: string
  className?: string
}

export declare function LocationInput(props: LocationInputProps): JSX.Element 