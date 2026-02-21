import {useCurrentFrame, useVideoConfig, interpolate, staticFile} from 'remotion';
import {Img} from 'remotion';

export const ProductShowcase = ({productName, price, description, imageUrl}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  
  // Animations
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 30], [0.8, 1]);
  const slideY = interpolate(frame, [30, 60], [50, 0]);
  
  // Exit animation
  const exitOpacity = interpolate(frame, [durationInFrames - 30, durationInFrames], [1, 0]);
  
  return (
    <div style={{
      flex: 1,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 60,
      opacity: exitOpacity,
    }}>
      {/* Product Image */}
      <div style={{
        transform: `scale(${scale})`,
        opacity,
        marginBottom: 40,
      }}>
        <Img
          src={imageUrl}
          style={{
            width: 600,
            height: 600,
            objectFit: 'contain',
            borderRadius: 20,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}
        />
      </div>
      
      {/* Product Name */}
      <div style={{
        transform: `translateY(${slideY}px)`,
        opacity,
        textAlign: 'center',
      }}>
        <h1 style={{
          fontSize: 72,
          fontWeight: 'bold',
          color: 'white',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}>
          {productName}
        </h1>        
        <p style={{
          fontSize: 36,
          color: 'rgba(255,255,255,0.9)',
          marginBottom: 30,
        }}>
          {description}
        </p>        
        <div style={{
          fontSize: 96,
          fontWeight: 'bold',
          color: '#ffd700',
          textShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}>
          {price}
        </div>
        
        <div style={{
          marginTop: 40,
          padding: '20px 40px',
          background: 'white',
          borderRadius: 50,
          fontSize: 32,
          fontWeight: 'bold',
          color: '#667eea',
        }}>
          Order at 3DLab.mt 🚀
        </div>
      </div>
    </div>
  );
};
