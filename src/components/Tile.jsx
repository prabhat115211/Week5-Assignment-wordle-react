export default function Tile({ letter = '', status = '', delay = 0 }) {
  const classes = ['tile'];
  if (letter && !status) classes.push('filled');
  if (status) classes.push(status, 'reveal');

  return (
    <div className={classes.join(' ')} style={{ animationDelay: `${delay}ms` }}>
      {letter}
    </div>
  );
}
