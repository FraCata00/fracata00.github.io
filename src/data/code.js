// Invented code for the home page, the same in both languages. Lines stay
// under 45 characters, so that they fit in half of the first screen.
export const heroCode = `SELECT sensor.name,
       json_agg(
         json_build_array(r.time, r.value)
         ORDER BY r.time
       ) AS points
FROM readings r
JOIN sensors sensor
  ON sensor.id = r.sensor_id
WHERE r.time BETWEEN :start AND :end
GROUP BY sensor.name;`;

export const acceptCode = `@transaction.atomic
def accept(booking, interpreter):
    """All the dates, or none."""
    dates = booking.dates.open()
    dates = dates.select_for_update()

    if not all(d.fits(interpreter)
               for d in dates):
        raise NotAvailable

    for date in dates:
        date.assign(interpreter)`;

export const callCode = `class IncomingCall extends StatelessWidget {
  const IncomingCall({required this.call});
  final Call call;

  Widget build(BuildContext context) {
    return CallScreen(
      title: call.language,
      subtitle: call.topic,
      onDecline: call.decline,
      onAccept: call.accept,
    );
  }
}`;

export const correctCode = `def correct(reading, corrections):
    """Only the last one in force."""
    active = [c for c in corrections
              if c.start <= reading.time]
    if not active:
        return reading.raw

    last = max(active, key=by_start)
    return reading.raw + last.offset`;

export const findLiveCode = `def find_live(segments):
    """Recordings repeat. People do not."""
    groups = group_by_sound(segments)

    for segment in segments:
        same = groups[segment.sound]
        segment.recorded = len(same) > 1

    return [s for s in segments
            if not s.recorded]`;
