import { useSemanticColors } from '../../hooks/useSemanticColors';
import { ThemedView } from './ThemedView';

export function Divider({ color }: { color?: string }) {
  const colors = useSemanticColors();
  const resolvedColor = color ?? colors.stroke.default;

  return (
    <ThemedView
      style={{
        height: 1,
        width: '100%',
        backgroundColor: resolvedColor,
      }}
    />
  );
}
