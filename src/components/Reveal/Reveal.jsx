import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Reveal({ as = 'div', className = '', children, ...rest }) {
  const [ref, isVisible] = useScrollReveal(true);
  const Component = as;
  const classes = ['reveal', isVisible ? 'visible' : '', className].filter(Boolean).join(' ');

  return (
    <Component ref={ref} className={classes} {...rest}>
      {children}
    </Component>
  );
}
