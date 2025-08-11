type ProjectExampleProps = {
  className?: string;
};

function ProjectExample({ className }: ProjectExampleProps) {
  return (
    <div className={`h-80 w-full ${className ?? ""}`}>
      <img
        src="code.jpg"
        alt="Visual"
        className="w-full h-full object-cover rounded-2xl"
      />
    </div>
  );
}

export default ProjectExample;
