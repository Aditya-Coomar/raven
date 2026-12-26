defmodule RavenSmsEngineTest do
  use ExUnit.Case
  doctest RavenSmsEngine

  test "greets the world" do
    assert RavenSmsEngine.hello() == :world
  end
end
