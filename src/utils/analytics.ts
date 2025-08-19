/* Analytics utilities */

import { Span, trace } from '@opentelemetry/api';

export function startSpan(name: string): Span {
  const tracer = trace.getTracer('default');
  return tracer.startSpan(name);
}

export function endSpan(span: Span): void {
  span.end();
}

export function logEvent(span: Span, eventName: string, attributes: Record<string, any> = {}): void {
  span.addEvent(eventName, attributes);
}