interface PlaceholderImageProps {
  className?: string;
  label?: string;
}

export default function PlaceholderImage({ className = '', label = 'Image Placeholder' }: PlaceholderImageProps) {
  return (
    <div className={`placeholder-box ${className}`}>
      <span>{label}</span>
    </div>
  );
}
