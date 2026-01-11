import { Router } from 'express';
import { eventStore } from '../store/event.store';

const router = Router();

router.get('/', (req, res) => {
  const { vehicle, level } = req.query;

  const filters: any = {};
  if (vehicle) filters.vehicle = vehicle;
  if (level) filters.level = level;
  
  const events = eventStore.query(filters);

  res.json(events);
});

export default router;
