namespace SeminariumB.Model
{
    public class EventDB
    {
        public int id { get; set; }
        public required string EventName { get; set; }
        public string? EventDescription { get; set; }
        public required string EventLocation { get; set; }
        public required DateTime EventDate { get; set; }
    }
}
