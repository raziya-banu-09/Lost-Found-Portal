import ItemForm from "../components/ItemForm";

function ReportFound() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <ItemForm
        title="Report Found Item"
        locationPlaceholder="Found Location"
        dateLabel="Date Found"
        submitMessage="Found item reported successfully!"
      />
    </div>
  );
}

export default ReportFound;