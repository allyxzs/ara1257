.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1257 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1257 demo
grafico:
	./bin/ara1257 grafico assets/grafico.svg
serve:
	./bin/ara1257 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1257 grafico /tmp/ara1257-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1257-grafico-check.svg
	./bin/ara1257 demo > /dev/null
	./bin/ara1257 panel exemplo/meses.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
