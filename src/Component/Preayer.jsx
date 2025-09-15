function Preayer({ name, time }) {
  return (
    <div className="card 
      mb-2.5 
      rounded-md 
      text-md sm:text-xl 
      p-3 sm:p-4 
      flex items-center justify-between
      border border-primary/30
      bg-secondary/60 
      text-white 
      dark:bg-background/40 dark:text-gray-900 dark:border-secondary/40
    ">
      <h3 className="font-semibold">{name}</h3>
      <p className="font-bold">{time}</p>
    </div>
  );
}

export default Preayer;
