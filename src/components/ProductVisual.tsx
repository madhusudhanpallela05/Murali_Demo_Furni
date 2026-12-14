import React, { useState } from 'react';
import { Product } from '../types/furniture';
import { ProductStudioArtwork } from './ProductStudioArtwork';

interface ProductVisualProps {
  product: Product;
  activeColorHex?: string;
  forceStudioView?: boolean;
  blueprintMode?: boolean;
  className?: string;
  imgClassName?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  activeColorHex,
  forceStudioView = false,
  blueprintMode = false,
  className = '',
  imgClassName = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const shouldShowPhoto = Boolean(product.imageUrl) && !imgFailed && !forceStudioView && !blueprintMode;

  if (shouldShowPhoto && product.imageUrl) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#F8F5EF] ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <ProductStudioArtwork
      variant={product.illustrationVariant}
      accentHex={activeColorHex ?? product.colors[0]?.hex}
      title={product.name}
      dimensions={product.dimensions}
      blueprintMode={blueprintMode}
      className={className}
    />
  );
};
