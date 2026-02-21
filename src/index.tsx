import {Composition, staticFile} from 'remotion';
import {ProductShowcase} from './ProductShowcase';

export const RemotionRoot = () => {
  return (
    <Composition
      id="ProductShowcase"
      component={ProductShowcase}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        productName: "3D Printed Phone Stand",
        price: "€15",
        description: "Sleek & Modern Design",
        imageUrl: staticFile("product.png"),
      }}
    />
  );
};
