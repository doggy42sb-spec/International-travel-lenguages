import Image from 'next/image';

const InternationalTravelLogo = ({
  alt = 'International Travel Languages',
  className = '',
  priority = false,
}) => (
  <span className={`relative block aspect-[4/1] overflow-hidden ${className}`}>
    <Image
      src="/logo con letras 2021.png"
      alt={alt}
      fill
      priority={priority}
      loading={priority ? undefined : 'eager'}
      sizes="(max-width: 640px) 260px, 320px"
      className="object-cover object-center"
    />
  </span>
);

export default InternationalTravelLogo;
