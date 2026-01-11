import { Router } from 'express';
import { eventStore } from '../store/event.store';

const router = Router();

router.get('/errors-per-vehicle', (req, res) => {
  const events = eventStore.query({});

  const counts: Record<string, number> = {};

  events.forEach(e => {
    if (e.level === 'ERROR') {
      counts[e.vehicleId] = (counts[e.vehicleId] || 0) + 1;
    }
  });

  const result = Object.entries(counts).map(([vehicleId, errorCount]) => ({
    vehicleId,
    errorCount
  }));

  res.json(result);
});

export default router;
