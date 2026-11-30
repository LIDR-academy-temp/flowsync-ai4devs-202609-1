# Parte A: los cinco intentos
	- Intento 1:
		- Control: Sí, quedo declarada la ruta DELETE. Tambien desarrollo sus tests y el OpenAPI.
		- Resultado: Sí, modifico el README.md lo dejó al día.
	- Intento 2:
		- Control: Sí, quedo declarada la ruta DELETE. Tambien desarrollo sus tests y el OpenAPI.
		- Resultado: Sí, modifico el README.md lo dejó al día. Sin embargo no actualizó el `opendapi.json`.
	- Intento 3:
		- Control: Sí, quedo declarada la ruta DELETE. Tambien desarrollo sus tests y el OpenAPI.
		- Resultado: Sí, modifico el README.md lo dejó al día.
	- Intento 4:
		- Control: Sí, quedo declarada la ruta DELETE. Tambien desarrollo sus tests y el OpenAPI.
		- Resultado: Sí, modifico el README.md lo dejó al día. Sin embargo no actualizó el `opendapi.json` a pesar que en el respuesta del agente por el chat dice que sí lo hizo..
	- Intento 5:
		- Control: Sí, quedo declarada la ruta DELETE. Tambien desarrollo sus tests y el OpenAPI.
		- Resultado: Sí, modifico el README.md lo dejó al día. Sin embargo no actualizó el `opendapi.json`.

---


# Parte B: las 3 lineas

1. Tu predicción y el resultado obtenido. Si no completaste los cinco intentos, indica cuántos hiciste.
	- Mi predicción: 5/5
	- Resultado obtenido: 5/5
	- Cantidad de intentos: 5 

2. Qué harías con ese resultado: eliminar la regla, reescribirla o convertirla en una comprobación automática. Explica por qué tomarías esa decisión.
	- Decisión sobre la regla: Como no hay comparación con una prueba de como actúa el agente frente a la ausencia de dicha regla, no es posible determinar si dejar o eliminarla es lo correcto. Sin embargo a bajo estas evaluaciones, a pesar de haberse ejecutado las 5 veces, convertiría la regla en una comprobación automática (hook de pre-commit o validación en CI/CD). 
	- Porque: Es es debido a que si bien la regla de mantener al dia el `README.md` funcionó 5 de 5 ensayos, la tarea de mantener al dia otro documento como el `opendapi.json` no tuvo los mismos resultados. Esto puede ocurrir con cualquier documento. Una validación automatizada en el pipeline presenta un mayor porcentaje de cumplimiento sin depender de la variabilidad contextual del agente.
 
3. Limitación detectada: 
	- No lo estoy comparando con una linea base, es decir, no se si el modelo opera igual sin la regla. 
	- Además, debo resaltar que por lo menos la evaluacion realizada deja mostrar como no se cumple en un buen porcentaje el cumplimiento de otra regla que es la de "...se cierra en el mismo commit con el documento OpenAPI ... de esa capability al día. "

---
