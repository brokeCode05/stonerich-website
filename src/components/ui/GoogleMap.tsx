import { COMPANY } from '@/lib/constants';

interface GoogleMapProps {
  className?: string;
}

// Build the Google Maps search query from the company address
const mapQuery = encodeURIComponent(
  `${COMPANY.address.street}, ${COMPANY.address.village}, ${COMPANY.address.barangay}, ${COMPANY.address.city}, Philippines`
);

const embedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

export default function GoogleMap({ className = 'w-full h-full' }: GoogleMapProps) {
  return (
    <iframe
      src={embedUrl}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title={`Map showing ${COMPANY.name} location`}
      style={{ border: 0 }}
      allowFullScreen
    />
  );
}
